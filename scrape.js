const { chromium } = require('playwright');

async function scrapeSums() {
  const browser = await chromium.launch();
  let globalTotal = 0;
  
  const seeds = [73,74,75,76,77,78,79,80,81,82];
  
  for (const seed of seeds) {
    const page = await browser.newPage();
    await page.goto(`https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`);
    
    // Wait for tables to load (dynamic content)
    await page.waitForSelector('table');
    
    // Extract all text from table cells, filter numbers
    const numbers = await page.evaluate(() => {
      const cells = document.querySelectorAll('table td, table th');
      return Array.from(cells)
        .map(cell => cell.textContent.trim())
        .filter(text => !isNaN(text) && text !== '')
        .map(Number);
    });
    
    const pageSum = numbers.reduce((a, b) => a + b, 0);
    globalTotal += pageSum;
    console.log(`Seed ${seed} sum: ${pageSum}`);
    
    await page.close();
  }
  
  await browser.close();
  console.log(`GLOBAL TOTAL SUM: ${globalTotal}`);
  return globalTotal;
}

scrapeSums();
