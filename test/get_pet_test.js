const chakram = require('chakram');
const expect = chakram.expect;

describe("GET /pet/{petId}", function () {
    it("should return a pet with ID 10", function () {
        const response = chakram.get("https://petstore.swagger.io/v2/pet/10");
        return response.then(function(res) {
            expect(res).to.have.status(200);
            expect(res.body).to.have.property("id", 10);
        });
    });
});
