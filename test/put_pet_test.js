const chakram = require('chakram');
const expect = chakram.expect;

describe("PUT /pet", function () {
    it("should update the pet with ID 20", function () {
        const updatedPet = {
            id: 20,
            category: { id: 1, name: "dog" },
            name: "guncelkopek",
            photoUrls: ["string"],
            tags: [{ id: 1, name: "tag1" }],
            status: "sold"
        };

        const response = chakram.put("https://petstore.swagger.io/v2/pet", updatedPet);
        return response.then(function(res) {
            expect(res).to.have.status(200);
            expect(res.body).to.have.property("id", 20);
            expect(res.body).to.have.property("name", "guncelkopek");
            expect(res.body).to.have.property("status", "sold");
        });
    });
});
