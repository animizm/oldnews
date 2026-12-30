// The only two things you need to fill in. Buttons stay hidden until you do.

// Discord Developer Portal > your app > General Information > Application ID.
// This number is public. Never put your bot TOKEN in this file.
const APPLICATION_ID = '1587707441691365408';

// A never-expiring invite to your support server, such as https://discord.gg/abc123
const SUPPORT_INVITE = 'https://discord.gg/rpUjk55wZj';

// ---- No need to change anything below ----
const links = {
  invite: /^\d+$/.test(APPLICATION_ID)
    && `https://discord.com/oauth2/authorize?client_id=${APPLICATION_ID}&scope=bot+applications.commands&permissions=274877992000`,
  support: SUPPORT_INVITE.startsWith('https://') && SUPPORT_INVITE,
};
for (const element of document.querySelectorAll('[data-link]')) {
  const address = links[element.dataset.link];
  if (!address) continue;
  element.href = address;
  element.hidden = false;
}
for (const element of document.querySelectorAll('[data-needs]')) {
  element.hidden = !links[element.dataset.needs];
}
