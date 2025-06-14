from locust import HttpUser, task, between

class PetstoreUser(HttpUser):
    wait_time = between(1, 3)

    @task
    def get_pet(self):
        self.client.get("/v2/pet/10")

    @task
    def add_pet(self):
        self.client.post("/v2/pet", json={locu
            "id": 99,
            "category": {"id": 1, "name": "cat"},
            "name": "loadtestpet",
            "photoUrls": ["string"],
            "tags": [{"id": 1, "name": "tag"}],
            "status": "available"
        })

    @task
    def update_pet(self):
        self.client.put("/v2/pet", json={
            "id": 99,
            "category": {"id": 1, "name": "cat"},
            "name": "updatedpet",
            "photoUrls": ["string"],
            "tags": [{"id": 1, "name": "tag"}],
            "status": "sold"
        })

    @task
    def delete_pet(self):
        self.client.delete("/v2/pet/99")
