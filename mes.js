const http = require('http');
const fs = require('fs');
const { parse } = require('url');

// Utility function to simulate delay
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Generate a random love score between 0–100
function generateScore() {
  return Math.floor(Math.random() * 101);
}

// Get love message based on average score
function getLoveMessage(avg) {
  if (avg <= 30) return 'Uh-oh... Maybe stay friends';
  if (avg <= 60) return "There's potential. Keep trying";
  if (avg <= 85) return 'You both are a great match';
  return 'Perfect soulmates';
}

// Append to results.json
function saveToJSON(data) {
  fs.appendFile('results.json', JSON.stringify(data, null, 2) + ',\n', (err) => {
    if (err) console.error('Error writing to results.json:', err);
  });
}

// Append to results.txt
function saveToText(data) {
  const line = ${data.name1} scored ${data.score1}%\n${data.name2} scored ${data.score2}%\nAverage: ${data.average}% - ${data.message}\n\n;
  fs.appendFile('results.txt', line, (err) => {
    if (err) console.error('Error writing to results.txt:', err);
  });
}

// Create server
const server = http.createServer(async (req, res) => {
  const url = parse(req.url, true);

  if (req.method === 'POST' && url.pathname === '/calculate') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      try {
        const { name1, name2 } = JSON.parse(body);

        if (!name1 || !name2) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Both name1 and name2 are required.' }));
          return;
        }

        console.log('Calculating compatibility...');
        await delay(1000);

        console.log('Analyzing hearts...');
        await delay(1000);

        console.log('Generating result...');
        await delay(1000);

        const score1 = generateScore();
        const score2 = generateScore();
        const average = Math.round((score1 + score2) / 2);
        const message = getLoveMessage(average);

        const result = {
          name1,
          score1,
          name2,
          score2,
          average,
          message
        };

        saveToJSON(result);
        saveToText(result);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));

      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON input.' }));
      }
    });

  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

// Start the server
server.listen(3000, () => {
  console.log('Love Calculator server running at http://localhost:3000');
});