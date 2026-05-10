import { ShieldCheck } from "lucide-react"

export const metadata = {
  title: "Політика конфіденційності | React Store",
  description: "Політика конфіденційності інтернет-магазину React Store",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="bg-gradient-to-b from-muted/50 to-background py-12 border-b">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary text-primary-foreground">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h1 className="text-4xl font-bold">Політика конфіденційності</h1>
          </div>
          <p className="text-muted-foreground">Останнє оновлення: 1 січня 2026 року</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-3">1. Загальні положення</h2>
              <p className="text-muted-foreground leading-relaxed">
                React Store (далі — &laquo;ми&raquo;) поважає вашу конфіденційність та зобов&apos;язується захищати
                персональні дані користувачів сайту reactstore.ua. Ця Політика конфіденційності описує, які дані ми
                збираємо, як їх використовуємо та які права ви маєте.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">2. Які дані ми збираємо</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Під час реєстрації, оформлення замовлення та використання сайту ми можемо збирати:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Ім&apos;я та прізвище</li>
                <li>Email адресу</li>
                <li>Номер телефону</li>
                <li>Адресу доставки (місто, відділення)</li>
                <li>Інформацію про замовлення та історію покупок</li>
                <li>Технічні дані (IP-адреса, тип браузера, файли cookie)</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">3. Як ми використовуємо ваші дані</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Ваші персональні дані використовуються виключно для:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Обробки та виконання замовлень</li>
                <li>Доставки придбаних товарів</li>
                <li>Зв&apos;язку з вами щодо вашого замовлення</li>
                <li>Надсилання email-розсилок (за вашою згодою)</li>
                <li>Покращення якості сервісу та аналітики</li>
                <li>Виконання вимог чинного законодавства</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">4. Передача даних третім особам</h2>
              <p className="text-muted-foreground leading-relaxed">
                Ми не продаємо та не передаємо ваші персональні дані третім особам, окрім випадків, коли це необхідно
                для виконання замовлення (наприклад, передача даних службам доставки Нова Пошта чи Укрпошта) або коли
                цього вимагає законодавство.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">5. Файли cookie</h2>
              <p className="text-muted-foreground leading-relaxed">
                Сайт використовує файли cookie для покращення вашого досвіду, запам&apos;ятовування налаштувань та
                аналізу трафіку. Ви можете відключити cookie у налаштуваннях вашого браузера, однак це може вплинути на
                функціональність сайту.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">6. Безпека даних</h2>
              <p className="text-muted-foreground leading-relaxed">
                Ми застосовуємо сучасні технічні та організаційні заходи для захисту ваших персональних даних від
                несанкціонованого доступу, зміни, розкриття або знищення. Передача даних здійснюється через захищене
                з&apos;єднання (HTTPS).
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">7. Ваші права</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                Відповідно до Закону України &laquo;Про захист персональних даних&raquo; ви маєте право:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Отримати інформацію про ваші персональні дані, що зберігаються у нас</li>
                <li>Вимагати виправлення неточних або неповних даних</li>
                <li>Вимагати видалення ваших даних (право бути забутим)</li>
                <li>Відмовитися від отримання маркетингових повідомлень</li>
                <li>Подати скаргу до контролюючого органу</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">8. Зміни до політики</h2>
              <p className="text-muted-foreground leading-relaxed">
                Ми залишаємо за собою право оновлювати цю Політику конфіденційності. Усі зміни будуть опубліковані на
                цій сторінці із зазначенням дати останнього оновлення.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">9. Контакти</h2>
              <p className="text-muted-foreground leading-relaxed">
                З питаннями щодо обробки ваших персональних даних звертайтеся:{" "}
                <a href="mailto:privacy@reactstore.ua" className="text-primary hover:underline">
                  privacy@reactstore.ua
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
