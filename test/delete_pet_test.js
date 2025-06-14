const chakram = require('chakram');
const expect = chakram.expect;

describe("DELETE /pet/{petId}", function () {
    it("should delete the pet with ID 20", function () {
        const response = chakram.delete("https://petstore.swagger.io/v2/pet/20");
        return response.then(function(res) {
            expect(res).to.have.status(200);
            expect(res.body).to.have.property("message", "20");
        });
    });
});
