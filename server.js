const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json({ limit: '50mb' })); // زيادة الحد لحجم الصور
app.use(express.static('public'));

const facesDir = path.join(__dirname, 'faces');
if (!fs.existsSync(facesDir)) fs.mkdirSync(facesDir);

app.post('/log-face', (req, res) => {
    const { imageBase64, timestamp } = req.body;
    const fileName = `face_${timestamp.replace(/[/, :]/g, "_")}.jpeg`;
    const filePath = path.join(facesDir, fileName);

    const base64Data = imageBase64.replace(/^data:image\/jpeg;base64,/, "");

    fs.writeFile(filePath, base64Data, 'base64', (err) => {
        if (err) {
            console.error(err);
            return res.status(500).send('خطأ في حفظ الصورة');
        }
        res.send('تم حفظ الوجه بنجاح');
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
