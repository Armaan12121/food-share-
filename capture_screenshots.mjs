import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ssDir = path.join(__dirname, 'screenshots');

async function capture() {
  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: { width: 1400, height: 900 },
    args: ['--no-sandbox'],
  });

  const page = await browser.newPage();

  // 1. Home page — Hero section
  console.log('Capturing Home page hero...');
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(ssDir, 'home_hero.png'), fullPage: false });

  // 2. Home page — scroll to How It Works + Get Started
  console.log('Capturing Home page — How It Works...');
  await page.evaluate(() => {
    const el = document.getElementById('how-it-works');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ssDir, 'home_howitworks.png'), fullPage: false });

  // 3. Donor Dashboard
  console.log('Capturing Donor Dashboard...');
  await page.goto('http://localhost:5173/donor', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(ssDir, 'donor_dashboard.png'), fullPage: false });

  // 4. Donor Dashboard — scroll to see posted food
  console.log('Capturing Donor Dashboard — posted food...');
  await page.evaluate(() => window.scrollTo(0, 600));
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ssDir, 'donor_posts.png'), fullPage: false });

  // 5. Organization Dashboard
  console.log('Capturing Organization Dashboard...');
  await page.goto('http://localhost:5173/organization', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(ssDir, 'org_dashboard.png'), fullPage: false });

  // 6. Org Dashboard — scroll down to see food cards
  console.log('Capturing Organization — food cards...');
  await page.evaluate(() => window.scrollTo(0, 400));
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(ssDir, 'org_foodcards.png'), fullPage: false });

  // 7. Notification panel — click on the bell icon
  console.log('Capturing Notification panel...');
  await page.goto('http://localhost:5173/organization', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1500));
  const notifBtn = await page.$('#nav-notifications-btn');
  if (notifBtn) {
    await notifBtn.click();
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(ssDir, 'notification_panel.png'), fullPage: false });
  } else {
    console.log('  Notification button not found, skipping...');
  }

  // 8. Team Portal Landing Page
  console.log('Capturing Team Portal Landing Page...');
  await page.goto('http://localhost:5173/developer-team', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(ssDir, 'team_portal.png'), fullPage: false });

  // 9. View Members Page
  console.log('Capturing View Members Page...');
  await page.goto('http://localhost:5173/team-management', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(ssDir, 'view_members.png'), fullPage: false });

  // 10. Add Member Page
  console.log('Capturing Add Member Page...');
  await page.goto('http://localhost:5173/add-member', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: path.join(ssDir, 'add_member.png'), fullPage: false });

  console.log('All screenshots captured!');
  await browser.close();
}

capture().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
