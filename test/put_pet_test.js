const chakram = require('chakram');
const expect = chakram.expect;
const { baseUrl, newPetId, buildPet, createPet } = require('./helpers');

describe("PUT /pet", function () {
    const petId = newPetId();

    before(function () {
        return createPet(petId);
    });

    it("should update name and status", function () {
        const updatedPet = buildPet(petId, "guncelkopek", "sold");
        return chakram.put(`${baseUrl}/pet`, updatedPet).then(function (res) {
            expect(res).to.have.status(200);
            expect(res.body).to.have.property("id", petId);
            expect(res.body).to.have.property("name", "guncelkopek");
            expect(res.body).to.have.property("status", "sold");
        });
    });
});
