const chakram = require('chakram');
const expect = chakram.expect;
const { baseUrl, newPetId, createPet } = require('./helpers');

describe("GET /pet/{petId}", function () {
    const petId = newPetId();

    before(function () {
        return createPet(petId);
    });

    it("should return the pet that was just created", function () {
        return chakram.get(`${baseUrl}/pet/${petId}`).then(function (res) {
            expect(res).to.have.status(200);
            expect(res.body).to.have.property("id", petId);
        });
    });
});
