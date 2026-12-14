const express = require('express');
const Unblocker = require('unblocker');

const app = express();
const unblocker = new Unblocker({ prefix: '/proxy/' });

app.use(unblocker);

app.get('/', (req, res) => {
  res.send(`
    <html>
      <body style="font-family: sans-serif; text-align: center; margin-top: 100px;">
        <h1>My Web Proxy</h1>
        <form onsubmit="event.preventDefault(); location.href='/proxy/' + document.getElementById('url').value;">
          <input type="text" id="url" placeholder="https://example.com" style="width: 300px; padding: 8px;" required>
          <button type="submit" style="padding: 8px 16px;">アクセス</button>
        </form>
      </body>
    </html>
  `);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Proxy running on port ${port}`);
}).on('upgrade', unblocker.onUpgrade);
