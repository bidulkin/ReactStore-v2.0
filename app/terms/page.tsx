import { FileText } from "lucide-react"

export const metadata = {
  title: "Умови використання | React Store",
  description: "Умови використання інтернет-магазину React Store",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="bg-gradient-to-b from-muted/50 to-background py-12 border-b">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary text-primary-foreground">
              <FileText className="h-5 w-5" />
            </div>
            <h1 className="text-4xl font-bold">Умови використання</h1>
          </div>
          <p className="text-muted-foreground">Останнє оновлення: 1 січня 2026 року</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-neutral max-w-none space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-3">1. Загальні положення</h2>
              <p className="text-muted-foreground leading-relaxed">
                Ці Умови використання (далі — &laquo;Умови&raquo;) регулюють відносини між React Store (далі —
                &laquo;Магазин&raquo;) та користувачами сайту reactstore.ua (далі — &laquo;Користувач&raquo;). Здійснюючи
                покупку або реєстрацію на сайті, Користувач підтверджує, що повністю ознайомлений та погоджується з
                цими Умовами.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">2. Реєстрація та акаунт</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Для оформлення замовлення необхідна реєстрація на сайті. Користувач зобов&apos;язується:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Надавати достовірну та актуальну інформацію під час реєстрації</li>
                <li>Зберігати конфіденційність даних для входу в акаунт</li>
                <li>Негайно повідомляти Магазин про несанкціоноване використання акаунту</li>
                <li>Не передавати доступ до свого акаунту третім особам</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">3. Замовлення та оплата</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Оформлюючи замовлення, Користувач підтверджує свій намір придбати обраний товар на умовах, зазначених
                на сайті. Магазин залишає за собою право відмовити у виконанні замовлення в наступних випадках:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Відсутність товару на складі</li>
                <li>Технічна помилка у відображенні ціни</li>
                <li>Неможливість зв&apos;язатися з Користувачем для підтвердження замовлення</li>
                <li>Підозра в шахрайських діях</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">4. Доставка</h2>
              <p className="text-muted-foreground leading-relaxed">
                Доставка здійснюється службами Нова Пошта та Укрпошта по всій території України. Терміни доставки
                залежать від обраного способу та регіону. Детальніше про умови доставки — на сторінці{" "}
                <a href="/delivery" className="text-primary hover:underline">
                  Доставка та оплата
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">5. Повернення та обмін</h2>
              <p className="text-muted-foreground leading-relaxed">
                Користувач має право повернути або обміняти товар протягом 14 днів з моменту отримання за умови, що
                товар не був у використанні та збережені його товарний вигляд та упаковка. Детальніше про процедуру
                повернення — на сторінці{" "}
                <a href="/returns" className="text-primary hover:underline">
                  Повернення товару
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">6. Інтелектуальна власність</h2>
              <p className="text-muted-foreground leading-relaxed">
                Усі матеріали сайту (тексти, зображення, дизайн, програмний код) є об&apos;єктами інтелектуальної
                власності React Store і захищені законодавством України. Будь-яке використання матеріалів без письмового
                дозволу заборонено.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">7. Обмеження відповідальності</h2>
              <p className="text-muted-foreground leading-relaxed">
                Магазин не несе відповідальності за непрямі збитки, які можуть виникнути внаслідок використання сайту
                або придбаних товарів. Уся інформація на сайті надається &laquo;як є&raquo; без жодних гарантій.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">8. Зміни до Умов</h2>
              <p className="text-muted-foreground leading-relaxed">
                Магазин залишає за собою право вносити зміни до цих Умов у будь-який час. Зміни набирають чинності з
                моменту їх публікації на сайті. Продовжуючи користуватися сайтом після внесення змін, Користувач
                погоджується з оновленою редакцією Умов.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">9. Контактна інформація</h2>
              <p className="text-muted-foreground leading-relaxed">
                З будь-яких питань щодо цих Умов звертайтеся за адресою{" "}
                <a href="mailto:support@reactstore.ua" className="text-primary hover:underline">
                  support@reactstore.ua
                </a>{" "}
                або телефоном +380 (44) 123-45-67.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
