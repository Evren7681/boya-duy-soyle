# .61 Büyük parmaklar: main'e uygulanacak yama

Bu daldaki `yama/61.bundle.b64`, `main`'deki `47330c1` üstüne gelen tek commit'i (`52032a6`, ".61: Büyük parmaklar") taşır.
Bağlayıcı büyük dosyaları (app.js, styles.css, Android kopyası) gönderemediği için commit git bundle olarak buraya kondu.

`git push` yapabilen bir oturumda:

```bash
git checkout main && git pull origin main
git fetch origin yama/61-buyuk-parmak
git show origin/yama/61-buyuk-parmak:yama/61.bundle.b64 | base64 -d > /tmp/b61.bundle
git bundle verify /tmp/b61.bundle
git pull --ff-only /tmp/b61.bundle main
git log --oneline -1   # 52032a6 olmalı
git push origin main
git push origin --delete yama/61-buyuk-parmak
```

`main` 47330c1'den ilerlemişse `--ff-only` reddeder: o zaman `git pull --rebase /tmp/b61.bundle main` yerine
bundle'ı geçici dala alıp (`git fetch /tmp/b61.bundle main:yama61`) `main` üstüne rebase edin, testleri çalıştırın.

Beklenen md5: bundle `2c0820586c7aa8841bcbc3c36385d127`.
