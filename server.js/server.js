const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const app = express();
const upload = multer({ dest: 'uploads/' });
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const MY_PASSWORD = "Ali@danger90";

app.get('/', (req, res) => {
  res.send('<h2>My Private Server</h2><p>Password:</p><form action="/login" method="post"><input type="password" name="pass"><button>Shiga</button></form><hr><h3>Upload File / Hoto / Bidiyo</h3><form action="/upload" method="post" enctype="multipart/form-data"><input type="file" name="file"><button>Upload</button></form><hr><h3>Contact</h3><form action="/contact" method="post">Suna: <input name="name"><br>Number: <input name="phone"><br><button>Ajiye Contact</button></form>');
});

app.post('/login', (req, res) => {
  if (req.body.pass === MY_PASSWORD) {
    res.send('Barka da zuwa! Password daidai ne');
  } else {
    res.send('Password ba daidai ba');
  }
});

app.post('/upload', upload.single('file'), (req, res) => {
  res.send('An ajiye file dinka <a href="/">Koma</a>');
});

app.post('/contact', (req, res) => {
  let contacts = [];
  if (fs.existsSync('contacts.json')) {
    contacts = JSON.parse(fs.readFileSync('contacts.json'));
  }
  contacts.push(req.body);
  fs.writeFileSync('contacts.json', JSON.stringify(contacts));
  res.send('An ajiye contact <a href="/">Koma</a>');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Running on ' + PORT));
