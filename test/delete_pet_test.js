const chakram = require('chakram');
const expect = chakram.expect;
const { baseUrl, newPetId, createPet } = require('./helpers');

describe("DELETE /pet/{petId}", function () {
    const petId = newPetId();

    before(function () {
        return createPet(petId);
    });

    it("should delete the pet", function () {
        return chakram.delete(`${baseUrl}/pet/${petId}`).then(function (res) {
            expect(res).to.have.status(200);
            expect(res.body).to.have.property("message", String(petId));
        });
    });

    it("should return 404 when the pet is deleted again", function () {
        return chakram.delete(`${baseUrl}/pet/${petId}`).then(function (res) {
            expect(res).to.have.status(404);
        });
    });
});
