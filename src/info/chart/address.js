import puppeteer from 'puppeteer';
import fs from 'fs'
import fetch from 'node-fetch';

const address = process.argv[2]

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}


(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    // You can add args here if needed
  });
  const browserURL = "http://127.0.0.1:9222";

  // const browser = await puppeteer.connect({ browserURL });
  const page = await browser.newPage()
  await page.setViewport({ width:1600, height: 900});

  // --- Listen for the chains API response ---
  let chain_info = null;
  page.on('response', async (response) => {
    try {
      const url = response.url();
      if (url.startsWith('https://api.de.fi/v1/chains?enabled=true')) {
        if (!chain_info) { // Only capture the first occurrence
          chain_info = await response.json();
        }
      }
    } catch (err) {
      // Ignore errors here, will handle later
    }
  });

  await page.goto(
    `https://de.fi/account/${address}/dashboard/portfolio-overview`,
    { waitUntil: 'networkidle0' }
  );
  try {
    let address 
    await page.waitForSelector('div.css-70qvj9 span', {timeout: 1000})
    address = await page.$$eval('div.css-70qvj9 span', (el) => el[0].getAttribute('aria-label'));
    let wallet = []
    await page.waitForSelector('div.five.wide.computer.sixteen.wide.mobile.sixteen.wide.tablet.column', {timeout: 1000})
    wallet = await page.$$eval('div.five.wide.computer.sixteen.wide.mobile.sixteen.wide.tablet.column', (el) => el.map((e) => e.textContent));
    // console.log(wallet)
    let crypto_info = []
    await page.waitForSelector('div.four.wide.computer.sixteen.wide.mobile.sixteen.wide.tablet.column', {timeout: 1000})
    crypto_info = await page.$$eval('div.four.wide.computer.sixteen.wide.mobile.sixteen.wide.tablet.column', (el) => el.map((e) => e.textContent));
    // console.log(crypto_info)

    // Wait a bit to ensure the API response is captured
    for (let i = 0; i < 10 && !chain_info; i++) {
      await sleep(200);
    }
    if (!chain_info) {
      chain_info = { error: 'chains API response not captured' };
    }

    let returnValue = {
        address: address,
        wallet: wallet,
        cryptoInfo: crypto_info,
        chainInfo: chain_info
      };
    await page.close();
    await browser.disconnect();
    console.log(JSON.stringify(returnValue)); // Convert the object to a JSON string and print it
    process.exit(0);
  } catch {
    let returnValue = {
        errors: "empty account or invalid token",
      };
    await page.close();
    await browser.disconnect();
    console.log(JSON.stringify(returnValue)); // Convert the object to a JSON string and print it
    process.exit(0);
  }
})();


// document.querySelector('div.button-TPBYkbxL.button-gbkEfGm4.withText-gbkEfGm4.button-uO7HM85b.apply-common-tooltip.isInteractive-uO7HM85b').click()