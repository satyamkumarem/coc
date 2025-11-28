const cocapi = require('clash-of-clans-api');
const fs = require("fs");

const client = cocapi({ token: process.env['TOKEN'] });

module.exports = async function() {
  const claninfo = await client.clanByTag('#2LG0P8YGU');
  const newmemberlist = claninfo.memberList.map(item => { return item.tag });
  //console.log(newmemberlist, typeof(newmemberlist));
  const oldmemberlist = require('./database/catchmembers.json');
  //console.log(oldmemberlist, typeof(oldmemberlist));

  let oldcontribution = require('./database/oldcontribution.json');

  const joined = newmemberlist.filter((v) => !oldmemberlist.includes(v));

  if (joined !== null) {
    for (let i = 0; i < joined.length; i++) {
      const memberinfo = await client.playerByTag(joined[i]);
      if (oldcontribution[joined[i]]) {
        oldcontribution[joined[i]] = { "oldcontribution": memberinfo.clanCapitalContributions, "contribution": oldcontribution[joined[i]].contribution }
      } else {
        oldcontribution[joined[i]] = { "oldcontribution": memberinfo.clanCapitalContributions, "contribution": 0 }
      }
    }
  }

  const leaved = oldmemberlist.filter((v) => !newmemberlist.includes(v));

  let newrankingdata = {};
  const oldrankingdata = require('./database/data.json');
  for (let i = 0; i < newmemberlist.length; i++) {
    const memberinfo = await client.playerByTag(newmemberlist[i]);
    const contribution = (memberinfo.clanCapitalContributions - oldcontribution[newmemberlist[i]].oldcontribution) + oldcontribution[newmemberlist[i]].contribution
    oldcontribution[newmemberlist[i]] = { "oldcontribution": memberinfo.clanCapitalContributions, "contribution": contribution }
    if (oldrankingdata[newmemberlist[i]]) {
      newrankingdata[newmemberlist[i]] = { "contribution": oldcontribution[newmemberlist[i]].contribution, "name": memberinfo.name, "townhall": memberinfo.townHallLevel, "trophies": memberinfo.trophies, "donations": memberinfo.donations }
    } else {
      newrankingdata[newmemberlist[i]] = { "contribution": oldcontribution[newmemberlist[i]].contribution, "name": memberinfo.name, "townhall": memberinfo.townHallLevel, "trophies": memberinfo.trophies, "donations": memberinfo.donations }
    }
  }

  fs.writeFileSync("database/oldcontribution.json", JSON.stringify(oldcontribution, null, 2), 'utf8');

  fs.writeFileSync("database/data.json", JSON.stringify(newrankingdata, null, 2), 'utf8');

  fs.writeFileSync("database/catchmembers.json", JSON.stringify(newmemberlist, null, 2), 'utf8');

  var today = new Date();
  var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
  var time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
  console.log(date + ' ' + time);
};