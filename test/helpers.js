// Bütün testlerin ortak kullandığı adres ve örnek kayıt.
const chakram = require('chakram');

const baseUrl = process.env.BASE_URL || 'https://petstore.swagger.io/v2';

// Petstore herkese açık bir sunucu. Başkasının kaydıyla çakışmamak için her test kendi ID'sini üretir.
function newPetId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

function buildPet(id, name, status) {
    return {
        id: id,
        category: { id: 1, name: "dog" },
        name: name,
        photoUrls: ["string"],
        tags: [{ id: 1, name: "tag1" }],
        status: status
    };
}

function createPet(id, name = "firlatankopek", status = "available") {
    return chakram.post(`${baseUrl}/pet`, buildPet(id, name, status));
}

module.exports = { baseUrl, newPetId, buildPet, createPet };
