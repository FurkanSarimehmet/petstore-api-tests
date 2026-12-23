# Petstore API Test Otomasyonu

[Swagger Petstore](https://petstore.swagger.io/) API'si için CRUD testleri ve yük testi.

## Ne test ediliyor

| İstek | Kontrol |
| --- | --- |
| `POST /pet` | Kayıt ekleniyor, dönen `id` ve `name` doğru |
| `GET /pet/{id}` | Eklenen kayıt okunuyor |
| `PUT /pet` | `name` ve `status` güncelleniyor |
| `DELETE /pet/{id}` | Kayıt siliniyor, ikinci silme `404` dönüyor |

Her test kendi kaydını `before` adımında oluşturur. Testler birbirine ve çalışma sırasına bağlı değildir.

## Çalıştırma

```bash
npm install
npm test
```

Başka bir sunucuya karşı çalıştırmak için: `BASE_URL=http://localhost:8080/v2 npm test`

Yük testi:

```bash
pip install locust
locust -f locustfile.py --host https://petstore.swagger.io
```

Elle test için `petstore_collection.json` dosyası Postman'e aktarılabilir.

## Teknolojiler

Node.js, Mocha, Chakram (Chai tabanlı), Locust (Python), Postman
