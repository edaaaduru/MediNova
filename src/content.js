// Sitedeki bütün metinler ve kurgusal doktor verileri. İki dil yan yana tutulur.
export const doctors = [
  {
    id: 'mehmet-yilmaz', workdays: [1, 2, 3, 4, 5], specialty: 'internal',
    name: 'Prof. Dr. Mehmet Yılmaz',
    tr: { branch: 'Dahiliye (İç Hastalıkları)', bio: 'Genel sağlık kontrolü ve iç hastalıklarının düzenli takibiyle ilgilenir. Görüşmelerde sade bir dil ve yazılı bir takip planı kullanır.', focus: ['Genel sağlık kontrolü', 'Kronik hastalık takibi', 'Koruyucu hekimlik'], days: 'Pazartesi – Cuma' },
    en: { branch: 'Internal Medicine', bio: 'Focuses on general check-ups and regular follow-up of internal conditions. Uses plain language and a written follow-up plan.', focus: ['General check-up', 'Long-term condition follow-up', 'Preventive care'], days: 'Monday – Friday' },
  },
  {
    id: 'ayse-demir', workdays: [1, 3, 5], specialty: 'cardiology',
    name: 'Doç. Dr. Ayşe Demir',
    tr: { branch: 'Kardiyoloji', bio: 'Kalp sağlığı değerlendirmesi ve uzun süreli takip üzerine çalışır. Kontrolleri kişinin günlük yaşamına göre planlar.', focus: ['Kalp sağlığı değerlendirmesi', 'Tansiyon takibi', 'Yaşam tarzı planı'], days: 'Pazartesi, Çarşamba, Cuma' },
    en: { branch: 'Cardiology', bio: 'Works on heart health assessment and long-term follow-up. Plans check-ups around each person’s daily life.', focus: ['Heart health assessment', 'Blood pressure follow-up', 'Lifestyle planning'], days: 'Monday, Wednesday, Friday' },
  },
  {
    id: 'emre-kaya', workdays: [2, 3, 4], specialty: 'orthopedics',
    name: 'Op. Dr. Emre Kaya',
    tr: { branch: 'Ortopedi ve Travmatoloji', bio: 'Kas, kemik ve eklem sağlığı alanında çalışır. Harekete güvenle dönüş için adım adım ilerleyen planlar hazırlar.', focus: ['Eklem sağlığı', 'Spor sonrası değerlendirme', 'Hareket planı'], days: 'Salı, Çarşamba, Perşembe' },
    en: { branch: 'Orthopaedics and Traumatology', bio: 'Works on muscle, bone and joint health. Prepares step-by-step plans for a safe return to movement.', focus: ['Joint health', 'Post-sport assessment', 'Movement planning'], days: 'Tuesday, Wednesday, Thursday' },
  },
  {
    id: 'selin-arslan', workdays: [1, 2, 4, 5], specialty: 'dermatology',
    name: 'Uzm. Dr. Selin Arslan',
    tr: { branch: 'Dermatoloji (Cildiye)', bio: 'Cilt sağlığı ve dermatolojik değerlendirme üzerine çalışır. Kolay uygulanabilen günlük bakım önerilerine önem verir.', focus: ['Cilt değerlendirmesi', 'Ben kontrolü', 'Günlük cilt bakımı'], days: 'Pazartesi, Salı, Perşembe, Cuma' },
    en: { branch: 'Dermatology', bio: 'Works on skin health and dermatological assessment. Values daily care advice that is easy to follow.', focus: ['Skin assessment', 'Mole check', 'Daily skin care'], days: 'Monday, Tuesday, Thursday, Friday' },
  },
];

export const files = {
  tr: { home: 'index.html', doctors: 'doktorlar.html', appointment: 'randevu.html', contact: 'iletisim.html', notFound: '404.html' },
  en: { home: 'en/index.html', doctors: 'en/doctors.html', appointment: 'en/appointment.html', contact: 'en/contact.html', notFound: 'en/404.html' },
};

export const text = {
  tr: {
    brandSub: 'AKILLI KLİNİK', tagline: 'Sağlığınız, bir dokunuş uzağınızda.',
    skip: 'İçeriğe geç', mainNav: 'Ana menü', footerNav: 'Alt menü', menuOpen: 'Menüyü aç', menuClose: 'Menüyü kapat',
    otherLang: 'EN', otherLangLabel: 'EN – Switch to English',
    nav: { home: 'Ana Sayfa', doctors: 'Doktorlarımız', services: 'Hizmetler', contact: 'İletişim', appointment: 'Randevu Al' },
    copyright: '© 2026 MediNova', disclaimer: 'Öğrenci projesi · Kurgusal klinik · Gerçek sağlık hizmeti sunmaz',
    noscript: 'Bu bölümün çalışması için tarayıcınızda JavaScript açık olmalıdır.',
    meta: {
      home: ['MediNova – Akıllı Klinik | Sağlığınız bir dokunuş uzağınızda', 'MediNova Akıllı Klinik: doktorunuzu bulun, uygun zaman önerilerini inceleyin ve örnek randevunuzu planlayın. Kurgusal bir öğrenci projesidir.'],
      doctors: ['Doktorlarımız | MediNova Akıllı Klinik', 'Dahiliye, kardiyoloji, ortopedi ve dermatoloji alanlarındaki örnek doktor profillerini uzmanlığa göre filtreleyin. Kurgusal öğrenci projesi.'],
      appointment: ['Randevu Al | MediNova Akıllı Klinik', 'Doktor seçin, akıllı zaman önerisini kullanın ve üç adımda örnek randevu oluşturun. Hiçbir bilgi sunucuya gönderilmez.'],
      contact: ['İletişim | MediNova Akıllı Klinik', 'MediNova öğrenci projesinin örnek iletişim formu ve çalışma saatleri. Form demo amaçlıdır, mesaj gönderilmez.'],
      notFound: ['Sayfa bulunamadı (404) | MediNova', 'Aradığınız sayfa bulunamadı. MediNova ana sayfasına dönebilirsiniz.'],
    },
    hero: { title: 'Sağlığınız bir dokunuş uzağınızda', body: 'MediNova Akıllı Klinik ile doktorunuzu bulun, uygun zaman önerilerini inceleyin ve dijital randevunuzu kolayca planlayın.', alt: 'Beyaz önlüklü, boynunda stetoskop olan gülümseyen kadın doktor' },
    services: {
      title: 'Hizmetlerimiz',
      items: [
        ['stethoscope', 'Dahiliye', 'Genel sağlık kontrolü ve iç hastalıkları takibi.'],
        ['heart', 'Kardiyoloji', 'Kalp sağlığınız için uzman değerlendirme ve takip.'],
        ['bone', 'Ortopedi', 'Kas, kemik ve iskelet sistemi sağlığı.'],
        ['check', 'Dermatoloji', 'Cilt sağlığı ve dermatolojik değerlendirme.'],
      ],
    },
    assistant: {
      title: 'Akıllı klinik asistanı', body: 'Aradığınız işlemi seçin; asistan sizi doğru sayfaya yönlendirsin.',
      note: 'Bu asistan tıbbi tavsiye vermez; yalnızca sitede yol gösterir.', label: 'Nasıl yardımcı olalım?', go: 'Devam Et',
      options: [['appointment', 'Randevu oluşturmak istiyorum'], ['doctors', 'Doktorları incelemek istiyorum'], ['services', 'Hizmetleri görmek istiyorum'], ['contact', 'Mesaj göndermek istiyorum']],
    },
    doctors: {
      title: 'Doktorlarımız', body: 'Alanında uzman doktor kadromuzla sağlığınız emin ellerde.', filter: 'Uzmanlık alanı', all: 'Tümü',
      view: 'Profilini Gör', close: 'Profili kapat', focus: 'İlgi alanları', days: 'Örnek çalışma günleri', book: 'Bu doktordan randevu al',
      fictional: 'Bu profil kurgusaldır; gerçek bir hekimi tanıtmaz.', count: '{n} doktor listeleniyor', portrait: '{name}, {branch} – portre fotoğrafı',
    },
    specialties: { internal: 'Dahiliye', cardiology: 'Kardiyoloji', orthopedics: 'Ortopedi', dermatology: 'Dermatoloji' },
    appointment: {
      title: 'Randevu Al', body: 'Size uygun doktoru, tarihi ve saati seçerek kolayca randevu oluşturun.', stepsLabel: 'Randevu adımları', steps: ['Doktor Seç', 'Tarih & Saat', 'Onay'],
      doctor: 'Doktor seçimi', choose: 'Doktor seçiniz', smart: 'Akıllı zaman önerisi', smartBody: 'Seçtiğiniz doktor için uygun bir örnek tarih ve saat önerelim.', suggest: 'Uygun Zaman Öner',
      date: 'Tarih seçimi', dateInput: 'Tarihi yazarak girin', times: 'Uygun saatler', prev: 'Önceki ay', next: 'Sonraki ay', personal: 'Kişisel bilgiler', submit: 'Randevuyu Onayla',
      doneTitle: 'Örnek randevunuz oluşturuldu', doneBody: 'Bu bir demodur: gerçek bir randevu açılmadı ve bilgileriniz hiçbir yere gönderilmedi.', again: 'Yeni randevu oluştur', code: 'Demo kodu', time: 'Tarih ve saat', person: 'Ad soyad', doctorShort: 'Doktor',
    },
    contact: { title: 'İletişim', body: 'Sorularınız için bize ulaşın. Bu form öğrenci projesi kapsamında örnek olarak hazırlanmıştır.', panel: 'Bize ulaşın', panelBody: 'MediNova kurgusal bir klinik projesidir. Bu sayfa gerçek bir sağlık kuruluşuna ait değildir.', hours: 'Örnek çalışma saatleri', hoursBody: 'Pazartesi – Cuma, 09:00 – 17:00', details: 'Örnek iletişim bilgileri', detailList: [['Adres', 'Örnek Mah. Sağlık Cad. No: 1, İstanbul'], ['Telefon', '0212 000 00 00'], ['E-posta', 'iletisim@medinova.example']], submit: 'Mesaj Gönder', doneTitle: 'Form doğrulandı', doneBody: 'Bu bir demodur: mesajınız gönderilmedi ve kaydedilmedi.', again: 'Yeni mesaj yaz' },
    fields: { first: 'Adınız', last: 'Soyadınız', phone: 'Telefon numaranız', email: 'E-posta adresiniz', subject: 'Konu', message: 'Mesajınız', consent: 'Girdiğim bilgilerin yalnızca bu demo işlemi için kullanılacağını anladım.' },
    notFound: { title: 'Aradığınız sayfayı bulamadık.', body: 'Bağlantı yanlış olabilir veya sayfa taşınmış olabilir. Ana sayfaya dönerek devam edebilirsiniz.', home: 'Ana Sayfaya Dön' },
    js: {
      locale: 'tr-TR', weekdays: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
      required: 'Bu alanı doldurun.', name: 'En az 2 harf girin.', phone: 'Geçerli bir telefon yazın. Örnek: 0555 000 00 00', email: 'Geçerli bir e-posta yazın. Örnek: ad@ornek.com', message: 'Mesajınız en az 10 karakter olmalı.', consent: 'Devam etmek için bu kutuyu işaretleyin.',
      doctor: 'Önce bir doktor seçin.', date: 'Bir tarih seçin.', time: 'Bir saat seçin.', dateClosed: 'Bu tarih uygun değil. Doktorun çalıştığı bir gün seçin.', slotTaken: '{time} bu tarihte dolu. Başka bir saat seçin.',
      suggested: 'Önerimiz: {date}, saat {time}. En yakın boş zaman seçildi. Farklı bir gün için yeniden tıklayın.', noSlot: 'Önümüzdeki 60 günde boş zaman bulunamadı.', full: 'dolu', today: 'bugün', noTimes: 'Bu günde boş saat kalmadı. Başka bir gün seçin.',
    },
  },
  en: {
    brandSub: 'SMART CLINIC', tagline: 'Your health, one touch away.',
    skip: 'Skip to content', mainNav: 'Main menu', footerNav: 'Footer menu', menuOpen: 'Open menu', menuClose: 'Close menu',
    otherLang: 'TR', otherLangLabel: 'TR – Türkçeye geç',
    nav: { home: 'Home', doctors: 'Our Doctors', services: 'Services', contact: 'Contact', appointment: 'Book Now' },
    copyright: '© 2026 MediNova', disclaimer: 'Student project · Fictional clinic · Does not provide real healthcare',
    noscript: 'JavaScript must be enabled in your browser for this section to work.',
    meta: {
      home: ['MediNova – Smart Clinic | Your health, one touch away', 'MediNova Smart Clinic: find a doctor, review suggested times and plan a sample appointment. A fictional student project.'],
      doctors: ['Our Doctors | MediNova Smart Clinic', 'Filter sample doctor profiles by specialty: internal medicine, cardiology, orthopaedics and dermatology. Fictional student project.'],
      appointment: ['Book an Appointment | MediNova Smart Clinic', 'Choose a doctor, use the smart time suggestion and create a sample appointment in three steps. Nothing is sent to a server.'],
      contact: ['Contact | MediNova Smart Clinic', 'Sample contact form and opening hours of the MediNova student project. The form is a demo and sends no message.'],
      notFound: ['Page not found (404) | MediNova', 'We could not find that page. You can return to the MediNova home page.'],
    },
    hero: { title: 'Your health is one touch away', body: 'Find your doctor with MediNova Smart Clinic, review suggested times and plan your digital appointment with ease.', alt: 'Smiling female doctor in a white coat with a stethoscope around her neck' },
    services: {
      title: 'Our Services',
      items: [
        ['stethoscope', 'Internal Medicine', 'General check-ups and follow-up of internal conditions.'],
        ['heart', 'Cardiology', 'Specialist assessment and follow-up for your heart.'],
        ['bone', 'Orthopaedics', 'Muscle, bone and skeletal system health.'],
        ['check', 'Dermatology', 'Skin health and dermatological assessment.'],
      ],
    },
    assistant: {
      title: 'Smart clinic assistant', body: 'Choose what you need and the assistant will take you to the right page.',
      note: 'This assistant does not give medical advice; it only guides you around the site.', label: 'How can we help?', go: 'Continue',
      options: [['appointment', 'I want to book an appointment'], ['doctors', 'I want to see the doctors'], ['services', 'I want to see the services'], ['contact', 'I want to send a message']],
    },
    doctors: {
      title: 'Our Doctors', body: 'Your health is in safe hands with our specialist doctors.', filter: 'Specialty', all: 'All',
      view: 'View Profile', close: 'Close profile', focus: 'Areas of interest', days: 'Sample working days', book: 'Book with this doctor',
      fictional: 'This profile is fictional and does not represent a real physician.', count: '{n} doctors listed', portrait: 'Portrait of {name}, {branch}',
    },
    specialties: { internal: 'Internal Medicine', cardiology: 'Cardiology', orthopedics: 'Orthopaedics', dermatology: 'Dermatology' },
    appointment: {
      title: 'Book an Appointment', body: 'Choose the doctor, date and time that suit you and book with ease.', stepsLabel: 'Booking steps', steps: ['Doctor', 'Date & Time', 'Confirm'],
      doctor: 'Doctor', choose: 'Choose a doctor', smart: 'Smart time suggestion', smartBody: 'Let us suggest a sample date and time for the doctor you chose.', suggest: 'Suggest a Time',
      date: 'Date', dateInput: 'Type a date', times: 'Available times', prev: 'Previous month', next: 'Next month', personal: 'Personal details', submit: 'Confirm Appointment',
      doneTitle: 'Your sample appointment is ready', doneBody: 'This is a demo: no real appointment was made and your details were not sent anywhere.', again: 'Book another', code: 'Demo code', time: 'Date and time', person: 'Name', doctorShort: 'Doctor',
    },
    contact: { title: 'Contact', body: 'Get in touch with your questions. This form is a sample made for a student project.', panel: 'Get in touch', panelBody: 'MediNova is a fictional clinic project. This page does not belong to a real healthcare provider.', hours: 'Sample opening hours', hoursBody: 'Monday – Friday, 09:00 – 17:00', details: 'Sample contact details', detailList: [['Address', 'Örnek Mah. Sağlık Cad. No: 1, Istanbul'], ['Phone', '0212 000 00 00'], ['Email', 'iletisim@medinova.example']], submit: 'Send Message', doneTitle: 'Form checked', doneBody: 'This is a demo: your message was not sent or saved.', again: 'Write another message' },
    fields: { first: 'First name', last: 'Last name', phone: 'Phone number', email: 'Email address', subject: 'Subject', message: 'Message', consent: 'I understand that my details are used only for this demo.' },
    notFound: { title: 'We could not find that page.', body: 'The link may be wrong or the page may have moved. You can continue from the home page.', home: 'Back to Home' },
    js: {
      locale: 'en-GB', weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      required: 'Fill in this field.', name: 'Enter at least 2 letters.', phone: 'Enter a valid phone number. Example: 0555 000 00 00', email: 'Enter a valid email. Example: name@example.com', message: 'Your message must be at least 10 characters.', consent: 'Tick this box to continue.',
      doctor: 'Choose a doctor first.', date: 'Choose a date.', time: 'Choose a time.', dateClosed: 'That date is not available. Choose a day the doctor works.', slotTaken: '{time} is taken on this date. Choose another time.',
      suggested: 'Our suggestion: {date} at {time}. The earliest free time is selected. Click again for a different day.', noSlot: 'No free time was found in the next 60 days.', full: 'taken', today: 'today', noTimes: 'No free times are left on this day. Choose another day.',
    },
  },
};
