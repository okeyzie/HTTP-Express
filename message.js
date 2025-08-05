const http = require('http');
const fs = require('fs');

// Utility to simulate delay using setTimeout
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Generate random score between 0 and 100
function getRandomScore() {
  return Math.floor(Math.random() * 101);
}

// Determine love recommendation based on average score
function getRecommendation(avg) {
  if (avg <= 30) return 'Uh-oh... Maybe stay friends';
  if (avg <= 60) return "There's potential. Keep trying";
  if (avg <= 85) return 'You both are a great match';
  return 'Perfect soulmates';
}

// Save result to results.json
function appendToJSON(result) {
  const jsonLine = JSON.stringify(result, null, 2) + ',\n';
  fs.appendFile('results.json', jsonLine, (err) => {
    if (err) console.error('Error writing to results.json:', err);
  });
}

// Save result to results.txt
function appendToText(result) {
  const line = ${result.name1}, scored ${result.score1}%\n${result.name2} scored ${result.score2}%\nAverage: ${result.average}% - ${result.message}\n\n;
  fs.appendFile('results.txt', line, (err) => {
    if (err) console.error('Error writing to results.txt:', err);
  });
}

// Create HTTP Server
const server = http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/calculate') {
    let body = '';

    // Collect incoming data
    req.on('data', chunk => {
      body += chunk.toString();
    });

    // When data is fully received
    req.on('end', async () => {
      try {
        const data = JSON.parse(body);
        const { name1, name2 } = data;

        if (!name1 || !name2) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Both name1 and name2 are required.' }));
          return;
        }

        // Simulated analysis steps
        console.log('Calculating compatibility...');
        await delay(1000);
        console.log('Analyzing hearts...');
        await delay(1000);
        console.log('Generating result...');
        await delay(1000);

        // Generate scores and average
        const score1 = getRandomScore();
        const score2 = getRandomScore();
        const average = Math.round((score1 + score2) / 2);
        const message = getRecommendation(average);

        const result = {
          name1,
          score1,
          name2,
          score2,
          average,
          message
        };

        // Save to both files
        appendToJSON(result);
        appendToText(result);

        // Respond to client
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));

      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON input.' }));
      }
    });

  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Endpoint not found.' }));
  }
});

// Start Server
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Love Calculator running at :${PORT}`);
});