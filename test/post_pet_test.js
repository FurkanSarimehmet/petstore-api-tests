const chakram = require('chakram');
const expect = chakram.expect;

describe("POST /pet", function () {
    it("should add a new pet with ID 20", function () {
        const newPet = {
            id: 20,
            category: { id: 1, name: "dog" },
            name: "firlatankopek",
            photoUrls: ["string"],
            tags: [{ id: 1, name: "tag1" }],
            status: "available"
        };

        const response = chakram.post("https://petstore.swagger.io/v2/pet", newPet);
        return response.then(function(res) {
            expect(res).to.have.status(200);
            expect(res.body).to.have.property("id", 20);
            expect(res.body).to.have.property("name", "firlatankopek");
        });
    });
});
