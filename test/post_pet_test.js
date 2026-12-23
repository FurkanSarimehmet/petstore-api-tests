const chakram = require('chakram');
const expect = chakram.expect;
const { newPetId, createPet } = require('./helpers');

describe("POST /pet", function () {
    it("should add a new pet", function () {
        const petId = newPetId();
        return createPet(petId, "firlatankopek").then(function (res) {
            expect(res).to.have.status(200);
            expect(res.body).to.have.property("id", petId);
            expect(res.body).to.have.property("name", "firlatankopek");
        });
    });
});
