import type { Locale } from '@/locale'

export type LongSection = { title: string; body: string }

export type LongPage = {
  sections: LongSection[]
  links: { href: string; label: string }[]
}

const de: Record<string, LongPage> = {
  'photo-film': {
    sections: [
      {
        title: 'Food-Fotografie für Restaurants in Berlin',
        body: 'JL Solutions fotografiert Gerichte, Drinks und Details für Restaurants, Cafés und Bars in Berlin. Die Aufnahmen entstehen in Ihrem Betrieb, damit Teller, Gläser und Räume so zu sehen sind, wie Gäste sie vor Ort erleben. Wir arbeiten mit dem vorhandenen Licht und ergänzen es nur dort, wo ein Motiv sonst nicht klar lesbar wäre. Vor dem Termin klären wir, welche Speisen und Getränke auf die Karte, die Website oder in Ihr Google-Profil sollen.'
      },
      {
        title: 'Restaurantfotografie und Ambiente',
        body: 'Neben einzelnen Tellern fotografieren wir den Raum: Eingang, Gastraum, Bar und Details, die den Ort wiedererkennbar machen. Diese Restaurantfotografie hilft, wenn Gäste vor dem Besuch sehen möchten, wo sie sitzen und welche Stimmung sie erwartet. Wir halten uns an den laufenden Betrieb und stimmen den Zeitpunkt so ab, dass Küche und Service die Motive vorbereiten können. Es entstehen keine gestellten Versprechen über Auslastung oder Bewertungen, sondern Bilder Ihrer eigenen Gerichte und Räume.'
      },
      {
        title: 'Formate für Karte, Lieferung und Social Media',
        body: 'Ein Motiv kann für mehrere Kanäle gebraucht werden: Speisekarte, Website, Lieferdienst-Profil, Google-Unternehmensprofil, Instagram und TikTok. Deshalb besprechen wir vorab, ob Sie eher ruhige Tellerfotos, Detailaufnahmen oder beides benötigen. Die Dateien bearbeiten wir so, dass Farben und Ausschnitte zum jeweiligen Einsatz passen. Welche Nutzungsrechte Sie erhalten, halten wir im Angebot fest, nachdem Sie uns gesagt haben, wo die Bilder erscheinen sollen.'
      },
      {
        title: 'Ablauf eines Shootings in Berlin',
        body: 'Sie nennen uns Ort, Wunschtermin und die gewünschten Motive. Danach stimmen wir Ablauf, Licht und Reihenfolge mit Ihnen ab. Am Termin fotografieren wir die vorbereiteten Gerichte und die Räume. Anschließend bearbeiten wir die Auswahl und stellen Ihnen die fertigen Dateien bereit. Wenn Sie zusätzlich kurze Videos brauchen, können Food-Video und Reels im selben Termin entstehen. Den genauen Umfang legen wir vorher gemeinsam fest.'
      },
      {
        title: 'Vorbereitung im Betrieb',
        body: 'Wählen Sie die wichtigsten Gerichte und Getränke aus und planen Sie, wer sie am Shootingtag anrichtet. Ein Termin außerhalb der Hauptgeschäftszeit gibt der Küche mehr Ruhe. Sagen Sie uns auch, welche Bereiche des Gastraums gezeigt werden sollen und ob Gäste während der Aufnahmen im Raum sind. Weitere Einzelheiten, etwa zu Requisiten oder zum Ablauf zwischen den Gängen, stimmen wir direkt mit Ihnen ab.'
      },
      {
        title: 'Region Berlin und Anfrage',
        body: 'JL Solutions arbeitet von Berlin-Lichtenberg aus, im Dong Xuan Center in der Herzbergstraße 128. Die Food-Fotografie richtet sich an Betriebe in Berlin. Schreiben Sie uns im Chat, per E-Mail an jonyngo@jlsolutions.info oder per Telefon und WhatsApp unter +49 152 33953121. Nennen Sie bitte Ort, Termin und die Motive, die Sie zeigen möchten. Kosten und Ablauf stehen anschließend im individuellen Angebot.'
      }
    ],
    links: [
      { href: '/food-video-berlin/', label: 'Food-Videos und Reels in Berlin' },
      { href: '/eventfotografie-berlin/', label: 'Eventfotografie und Eventvideo in Berlin' },
      { href: '/gravur/', label: 'Lasergravur in Berlin' }
    ]
  },
  'food-video-berlin': {
    sections: [
      {
        title: 'Food-Video und Reels für Betriebe in Berlin',
        body: 'JL Solutions filmt Gerichte, Drinks und kurze Abläufe für Restaurants, Cafés und Bars in Berlin. Die Videos entstehen vor Ort, damit Bewegung, Anrichten und Raum zusammenpassen. Ein Reel kann ein Gericht zeigen, einen Drink an der Bar oder einen kurzen Blick durch den Gastraum. Wir erfinden keine Reichweiten und keine Ergebnisse, sondern halten fest, was in Ihrem Betrieb tatsächlich zu sehen ist.'
      },
      {
        title: 'Wofür die Aufnahmen gedacht sind',
        body: 'Kurze Videos eignen sich für Instagram, TikTok, die Website und Ihr Google-Profil. Längere Abläufe können zeigen, wie ein Gericht angerichtet oder ein Drink zubereitet wird, sofern das in Ihrem Betrieb so stattfindet. Vor dem Termin klären wir, welche Clips Sie brauchen und ob sie hochkant, quer oder in beiden Formaten geschnitten werden sollen. Die spätere Verwendung halten wir im Angebot fest.'
      },
      {
        title: 'Foto und Video im selben Termin',
        body: 'Viele Betriebe brauchen Standbilder und kurze Clips derselben Gerichte. Beides lässt sich in einem Termin kombinieren, wenn Küche und Ablauf das zulassen. Sie sagen uns, welche Motive als Foto und welche als Video gebraucht werden. Danach planen wir die Reihenfolge so, dass warme Speisen nicht unnötig lange stehen. Die Food-Fotografie bleibt auf der eigenen Seite beschrieben, falls Sie zuerst nur Bilder benötigen.'
      },
      {
        title: 'Ablauf vor Ort',
        body: 'Sie nennen Ort, Wunschtermin und die gewünschten Szenen. Wir stimmen Licht, Wege im Raum und die Reihenfolge mit Ihnen ab. Während der Aufnahme arbeiten wir mit dem Team vor Ort, damit Service und Küche den Ablauf kennen. Danach schneiden und bearbeiten wir die vereinbarten Clips. Musik, Texteinblendungen oder Untertitel besprechen wir nur, wenn Sie sie für den jeweiligen Kanal brauchen.'
      },
      {
        title: 'Vorbereitung',
        body: 'Legen Sie fest, welche Gerichte und Drinks gefilmt werden und wer sie anrichtet. Ein ruhiger Zeitpunkt außerhalb der Hauptgeschäftszeit hilft. Sagen Sie uns, ob Gäste im Raum sein dürfen und welche Bereiche nicht gezeigt werden sollen. Wenn ein Gericht nur zu bestimmten Zeiten verfügbar ist, planen wir den Termin danach.'
      },
      {
        title: 'Anfrage aus Berlin',
        body: 'JL Solutions sitzt in Berlin-Lichtenberg, Herzbergstraße 128, Halle 1, Raum 113. Für Food-Video und Reels in Berlin erreichen Sie uns im Chat, unter jonyngo@jlsolutions.info oder telefonisch unter +49 152 33953121. Nennen Sie Ort, Termin und die Szenen, die Sie zeigen möchten. Das Angebot beschreibt danach Umfang und Ablauf, ohne dass auf dieser Seite ein Preis steht.'
      }
    ],
    links: [
      { href: '/photo-film/', label: 'Food-Fotografie in Berlin' },
      { href: '/eventfotografie-berlin/', label: 'Eventfotografie und Eventvideo in Berlin' },
      { href: '/#kontakt', label: 'Shooting anfragen' }
    ]
  },
  'eventfotografie-berlin': {
    sections: [
      {
        title: 'Eventfotografie und Videografie in Berlin',
        body: 'JL Solutions fotografiert und filmt Events in Berlin, zum Beispiel Seminare, Firmenveranstaltungen und private Feiern. Die Aufnahmen halten fest, was vor Ort geschieht: Raum, Ablauf, Rednerinnen und Redner, Gäste und Details der Veranstaltung. Wir versprechen keine bestimmte Bildwirkung und keine Veröffentlichungszahlen. Sie erhalten die vereinbarten Fotos und Videos für Ihre eigene Verwendung.'
      },
      {
        title: 'Was wir bei einem Event aufnehmen',
        body: 'Vor dem Termin klären wir, welche Teile des Ablaufs wichtig sind: Ankommen, Programm, Pausen, Essen oder der Abschluss. Bei einem Seminar können das Raum, Vortrag und Arbeitsgruppen sein. Bei einer Feier eher Empfang, gemeinsame Momente und der Ort selbst. Sagen Sie uns auch, ob einzelne Personen nicht fotografiert werden sollen. Diese Hinweise halten wir vor Beginn fest.'
      },
      {
        title: 'Foto, Video oder beides',
        body: 'Manche Veranstaltungen brauchen eine Bildauswahl für Website und Einladung, andere zusätzlich einen kurzen Film. Wir besprechen, ob Sie Fotos, Video oder beides benötigen und wo das Material später erscheinen soll. Die Nutzungsrechte stehen im Angebot. Eventdekoration ist eine eigene Leistung und auf der Seite Events & Decor beschrieben. Diese Seite behandelt die fotografische und filmische Begleitung.'
      },
      {
        title: 'Ablauf',
        body: 'Sie nennen Ort, Datum, Zeitrahmen und die Programmpunkte, die festgehalten werden sollen. Wir stimmen Ankunft, Wege im Raum und Ansprechpartner vor Ort ab. Während der Veranstaltung arbeiten wir so, dass der Ablauf möglichst wenig unterbrochen wird. Danach wählen wir die Aufnahmen aus und bearbeiten sie. Den Lieferweg und den Umfang legen wir vorher fest.'
      },
      {
        title: 'Vorbereitung mit dem Veranstalter',
        body: 'Hilfreich sind ein kurzer Ablaufplan, der Name einer Ansprechperson und Hinweise zum Licht im Raum. Wenn es einen Zeitplan mit festen Programmpunkten gibt, schicken Sie ihn uns vorab. Bei privaten Feiern reicht oft eine kurze Beschreibung des Ablaufs. Besondere Wünsche, etwa Gruppenbilder zu einer bestimmten Uhrzeit, sollten vorher feststehen.'
      },
      {
        title: 'Anfrage',
        body: 'Für Eventfotografie und Eventvideo in Berlin schreiben Sie uns im Chat, an jonyngo@jlsolutions.info oder per Telefon und WhatsApp unter +49 152 33953121. Nennen Sie Ort, Datum und was die Aufnahmen zeigen sollen. JL Solutions arbeitet von der Herzbergstraße 128 in Berlin-Lichtenberg aus. Das Angebot folgt nach Ihrer Anfrage.'
      }
    ],
    links: [
      { href: '/photo-film/', label: 'Food-Fotografie in Berlin' },
      { href: '/food-video-berlin/', label: 'Food-Videos und Reels in Berlin' },
      { href: '/events/', label: 'Events und Decor in Berlin' }
    ]
  }
}

const en: Record<string, LongPage> = {
  'photo-film': {
    sections: [
      {
        title: 'Food photography for restaurants in Berlin',
        body: 'JL Solutions photographs dishes, drinks and details for restaurants, cafés and bars in Berlin. The pictures are taken in your business, so plates, glasses and rooms appear as guests see them on site. We work with the available light and add light only where a subject would otherwise be hard to read. Before the appointment we agree which dishes and drinks should appear on the menu, the website or your Google profile.'
      },
      {
        title: 'Restaurant photography and atmosphere',
        body: 'Besides single plates, we photograph the room: entrance, dining room, bar and details that make the place recognisable. This restaurant photography helps when guests want to see where they will sit and what the room feels like. We work around service and agree a time when the kitchen can prepare the dishes. The pictures show your own food and rooms. They are not claims about occupancy or reviews.'
      },
      {
        title: 'Formats for menus, delivery and social media',
        body: 'One subject may be needed for several channels: menu, website, delivery profile, Google Business Profile, Instagram and TikTok. We therefore agree in advance whether you need calm plate photos, detail shots or both. We edit the files so colour and crop fit the intended use. The usage rights are written into the quote after you tell us where the pictures will appear.'
      },
      {
        title: 'How a shoot in Berlin works',
        body: 'You tell us the place, the preferred date and the shots you want. We then agree the sequence, the light and the order. On the day we photograph the prepared dishes and the rooms. Afterwards we edit the selection and hand over the finished files. If you also need short videos, food video and reels can be made in the same appointment. We set the scope together beforehand.'
      },
      {
        title: 'Preparing the business',
        body: 'Choose the most important dishes and drinks and decide who will plate them on the day. A time outside the busiest service gives the kitchen more calm. Tell us which parts of the dining room should be shown and whether guests will be in the room. Further details, such as props or the order between courses, are agreed with you directly.'
      },
      {
        title: 'Berlin and how to enquire',
        body: 'JL Solutions works from Berlin-Lichtenberg, at Dong Xuan Center, Herzbergstraße 128. The food photography is for businesses in Berlin. Write in the chat, by email to jonyngo@jlsolutions.info or by phone and WhatsApp on +49 152 33953121. Please include the place, the date and the shots you want to show. Cost and sequence are then set out in the individual quote.'
      }
    ],
    links: [
      { href: '/en/food-video-berlin/', label: 'Food videos and reels in Berlin' },
      { href: '/en/eventfotografie-berlin/', label: 'Event photography and video in Berlin' },
      { href: '/en/gravur/', label: 'Laser engraving in Berlin' }
    ]
  },
  'food-video-berlin': {
    sections: [
      {
        title: 'Food video and reels for businesses in Berlin',
        body: 'JL Solutions films dishes, drinks and short sequences for restaurants, cafés and bars in Berlin. The videos are made on site, so movement, plating and the room belong together. A reel can show a dish, a drink at the bar or a short view through the dining room. We do not invent reach or results. We record what can actually be seen in your business.'
      },
      {
        title: 'Where the videos are used',
        body: 'Short videos can be used on Instagram, TikTok, the website and your Google profile. A longer sequence can show a dish being plated or a drink being made, if that is how it happens in your business. Before the appointment we agree which clips you need and whether they should be cut vertically, horizontally or both. Later use is written into the quote.'
      },
      {
        title: 'Photo and video in one appointment',
        body: 'Many businesses need still pictures and short clips of the same dishes. Both can be combined in one appointment if the kitchen and the sequence allow it. You tell us which subjects are needed as photos and which as video. We then plan the order so hot dishes do not stand longer than necessary. Food photography is described on its own page if you first need pictures only.'
      },
      {
        title: 'On the day',
        body: 'You name the place, the preferred date and the scenes. We agree light, movement in the room and the order with you. During the recording we work with the team on site so service and kitchen know the sequence. Afterwards we cut and edit the agreed clips. Music, titles or subtitles are discussed only if you need them for that channel.'
      },
      {
        title: 'Preparation',
        body: 'Decide which dishes and drinks will be filmed and who will plate them. A quiet time outside the busiest service helps. Tell us whether guests may be in the room and which areas should not be shown. If a dish is only available at certain times, we plan the appointment around that.'
      },
      {
        title: 'Enquiry from Berlin',
        body: 'JL Solutions is based in Berlin-Lichtenberg, Herzbergstraße 128, Halle 1, Raum 113. For food video and reels in Berlin, use the chat, jonyngo@jlsolutions.info or +49 152 33953121. Include the place, the date and the scenes you want to show. The quote then describes scope and sequence. This page does not list a price.'
      }
    ],
    links: [
      { href: '/en/photo-film/', label: 'Food photography in Berlin' },
      { href: '/en/eventfotografie-berlin/', label: 'Event photography and video in Berlin' },
      { href: '/en/#kontakt', label: 'Request a shoot' }
    ]
  },
  'eventfotografie-berlin': {
    sections: [
      {
        title: 'Event photography and videography in Berlin',
        body: 'JL Solutions photographs and films events in Berlin, for example seminars, company events and private celebrations. The recordings show what happens on site: the room, the sequence, speakers, guests and details of the occasion. We do not promise a particular effect or publication numbers. You receive the agreed photos and videos for your own use.'
      },
      {
        title: 'What we record at an event',
        body: 'Before the appointment we agree which parts of the programme matter: arrival, programme, breaks, food or the close. For a seminar that may be the room, the talk and working groups. For a celebration it may be the reception, shared moments and the place itself. Tell us if some people should not be photographed. We note that before we start.'
      },
      {
        title: 'Photo, video or both',
        body: 'Some events need a picture selection for a website and an invitation, others also need a short film. We discuss whether you need photos, video or both, and where the material will appear later. Usage rights are set out in the quote. Event decoration is a separate service and is described on the Events and Decor page. This page covers photographic and film coverage.'
      },
      {
        title: 'Sequence',
        body: 'You name the place, the date, the time frame and the programme points that should be recorded. We agree arrival, movement in the room and a contact person on site. During the event we work so the programme is interrupted as little as possible. Afterwards we select and edit the recordings. Delivery and scope are agreed beforehand.'
      },
      {
        title: 'Preparation with the organiser',
        body: 'A short running order, the name of a contact person and notes on the light in the room are useful. If there is a timetable with fixed programme points, send it in advance. For private celebrations a short description of the sequence is often enough. Special requests, such as group pictures at a set time, should be agreed beforehand.'
      },
      {
        title: 'Enquiry',
        body: 'For event photography and event video in Berlin, write in the chat, to jonyngo@jlsolutions.info or by phone and WhatsApp on +49 152 33953121. Include the place, the date and what the recordings should show. JL Solutions works from Herzbergstraße 128 in Berlin-Lichtenberg. The quote follows your enquiry.'
      }
    ],
    links: [
      { href: '/en/photo-film/', label: 'Food photography in Berlin' },
      { href: '/en/food-video-berlin/', label: 'Food videos and reels in Berlin' },
      { href: '/en/events/', label: 'Events and decor in Berlin' }
    ]
  }
}

const vi: Record<string, LongPage> = {
  'photo-film': {
    sections: [
      {
        title: 'Chụp ảnh món ăn cho nhà hàng tại Berlin',
        body: 'JL Solutions chụp món ăn, đồ uống và chi tiết cho nhà hàng, quán cà phê và quán bar tại Berlin. Ảnh được chụp tại cơ sở của bạn, để đĩa, ly và không gian hiện lên như khách nhìn thấy tại chỗ. Chúng tôi dùng ánh sáng sẵn có và chỉ bổ sung khi chủ thể khó nhìn rõ. Trước buổi chụp, chúng tôi thống nhất món ăn và đồ uống nào cần cho thực đơn, website hoặc hồ sơ Google.'
      },
      {
        title: 'Ảnh nhà hàng và không gian',
        body: 'Ngoài từng đĩa ăn, chúng tôi chụp không gian: lối vào, phòng ăn, quầy bar và những chi tiết giúp nhận ra địa điểm. Ảnh nhà hàng giúp khách xem trước chỗ ngồi và không khí. Chúng tôi làm việc theo nhịp phục vụ và chọn thời điểm để bếp chuẩn bị món. Ảnh thể hiện món ăn và không gian của chính bạn, không phải lời hứa về lượng khách hay đánh giá.'
      },
      {
        title: 'Định dạng cho thực đơn, giao đồ ăn và mạng xã hội',
        body: 'Một chủ đề có thể cần cho nhiều kênh: thực đơn, website, hồ sơ giao đồ ăn, hồ sơ Google, Instagram và TikTok. Vì vậy chúng tôi thống nhất trước bạn cần ảnh đĩa yên tĩnh, ảnh chi tiết hay cả hai. Chúng tôi chỉnh tệp để màu và khung hình phù hợp với nơi sử dụng. Quyền sử dụng được ghi trong báo giá sau khi bạn cho biết ảnh sẽ xuất hiện ở đâu.'
      },
      {
        title: 'Buổi chụp tại Berlin diễn ra thế nào',
        body: 'Bạn cho biết địa điểm, ngày mong muốn và những cảnh cần chụp. Sau đó chúng tôi thống nhất trình tự, ánh sáng và thứ tự. Trong ngày chụp, chúng tôi chụp món đã chuẩn bị và không gian. Tiếp theo chúng tôi chỉnh lựa chọn và bàn giao tệp hoàn thiện. Nếu bạn cũng cần video ngắn, video món ăn và reel có thể thực hiện trong cùng buổi. Phạm vi được thống nhất trước.'
      },
      {
        title: 'Chuẩn bị tại cơ sở',
        body: 'Hãy chọn những món ăn và đồ uống quan trọng nhất và quyết định ai sẽ bày món trong ngày chụp. Thời điểm ngoài giờ cao điểm giúp bếp làm việc thong thả hơn. Cho chúng tôi biết khu vực nào của phòng ăn cần hiện lên và liệu khách có ở trong phòng hay không. Các chi tiết khác được thống nhất trực tiếp với bạn.'
      },
      {
        title: 'Berlin và cách gửi yêu cầu',
        body: 'JL Solutions làm việc từ Berlin-Lichtenberg, tại Dong Xuan Center, Herzbergstraße 128. Dịch vụ chụp ảnh món ăn dành cho các cơ sở tại Berlin. Hãy nhắn trong chat, gửi email tới jonyngo@jlsolutions.info hoặc gọi và nhắn WhatsApp theo số +49 152 33953121. Vui lòng ghi địa điểm, thời gian và những cảnh bạn muốn thể hiện. Chi phí và trình tự sau đó được ghi trong báo giá riêng.'
      }
    ],
    links: [
      { href: '/vi/food-video-berlin/', label: 'Video món ăn và reel tại Berlin' },
      { href: '/vi/eventfotografie-berlin/', label: 'Ảnh và video sự kiện tại Berlin' },
      { href: '/vi/gravur/', label: 'Khắc laser tại Berlin' }
    ]
  },
  'food-video-berlin': {
    sections: [
      {
        title: 'Video món ăn và reel cho cơ sở tại Berlin',
        body: 'JL Solutions quay món ăn, đồ uống và những đoạn ngắn cho nhà hàng, quán cà phê và quán bar tại Berlin. Video được thực hiện tại chỗ, để chuyển động, cách bày món và không gian đi cùng nhau. Một reel có thể cho thấy món ăn, đồ uống tại quầy bar hoặc một góc phòng ăn. Chúng tôi không đưa ra số liệu tiếp cận hay kết quả. Chúng tôi ghi lại những gì thực sự thấy được tại cơ sở của bạn.'
      },
      {
        title: 'Video dùng ở đâu',
        body: 'Video ngắn có thể dùng trên Instagram, TikTok, website và hồ sơ Google. Một đoạn dài hơn có thể cho thấy món được bày hoặc đồ uống được pha, nếu việc đó diễn ra như vậy tại cơ sở của bạn. Trước buổi quay, chúng tôi thống nhất bạn cần những clip nào và cắt dọc, ngang hay cả hai. Việc sử dụng sau đó được ghi trong báo giá.'
      },
      {
        title: 'Ảnh và video trong cùng một buổi',
        body: 'Nhiều cơ sở cần ảnh tĩnh và clip ngắn của cùng những món ăn. Cả hai có thể kết hợp trong một buổi nếu bếp và trình tự cho phép. Bạn cho biết chủ đề nào cần ảnh và chủ đề nào cần video. Sau đó chúng tôi sắp thứ tự để món nóng không phải chờ lâu hơn mức cần thiết. Nếu trước mắt bạn chỉ cần ảnh, trang chụp ảnh món ăn mô tả phần đó riêng.'
      },
      {
        title: 'Trong ngày quay',
        body: 'Bạn nêu địa điểm, ngày mong muốn và các cảnh. Chúng tôi thống nhất ánh sáng, lối đi trong phòng và thứ tự với bạn. Trong lúc quay, chúng tôi làm việc với đội ngũ tại chỗ để phục vụ và bếp biết trình tự. Sau đó chúng tôi cắt và chỉnh các clip đã thống nhất. Nhạc, chữ hoặc phụ đề chỉ được bàn khi bạn cần cho kênh đó.'
      },
      {
        title: 'Chuẩn bị',
        body: 'Hãy quyết định món ăn và đồ uống nào sẽ được quay và ai bày món. Thời điểm yên tĩnh ngoài giờ cao điểm sẽ thuận lợi hơn. Cho chúng tôi biết khách có được ở trong phòng không và khu vực nào không nên xuất hiện. Nếu một món chỉ có vào một số giờ, chúng tôi xếp lịch theo điều đó.'
      },
      {
        title: 'Gửi yêu cầu tại Berlin',
        body: 'JL Solutions đặt tại Berlin-Lichtenberg, Herzbergstraße 128, Halle 1, Raum 113. Để hỏi về video món ăn và reel tại Berlin, hãy dùng chat, email jonyngo@jlsolutions.info hoặc số +49 152 33953121. Ghi địa điểm, thời gian và các cảnh bạn muốn thể hiện. Báo giá sau đó mô tả phạm vi và trình tự. Trang này không ghi giá.'
      }
    ],
    links: [
      { href: '/vi/photo-film/', label: 'Chụp ảnh món ăn tại Berlin' },
      { href: '/vi/eventfotografie-berlin/', label: 'Ảnh và video sự kiện tại Berlin' },
      { href: '/vi/#kontakt', label: 'Đặt buổi chụp' }
    ]
  },
  'eventfotografie-berlin': {
    sections: [
      {
        title: 'Chụp ảnh và quay video sự kiện tại Berlin',
        body: 'JL Solutions chụp ảnh và quay phim sự kiện tại Berlin, ví dụ hội thảo, sự kiện công ty và buổi tiệc riêng. Bản ghi cho thấy những gì diễn ra tại chỗ: không gian, trình tự, người phát biểu, khách và chi tiết của dịp đó. Chúng tôi không hứa một hiệu ứng cụ thể hay số lượt đăng. Bạn nhận ảnh và video đã thống nhất để tự sử dụng.'
      },
      {
        title: 'Chúng tôi ghi lại gì tại sự kiện',
        body: 'Trước buổi làm việc, chúng tôi thống nhất phần nào của chương trình là quan trọng: lúc đến, chương trình, giờ nghỉ, đồ ăn hoặc lúc kết thúc. Với hội thảo, đó có thể là phòng, bài nói và nhóm làm việc. Với buổi tiệc, đó có thể là lúc đón khách, khoảnh khắc chung và chính địa điểm. Hãy cho chúng tôi biết nếu có người không muốn bị chụp. Chúng tôi ghi nhận điều đó trước khi bắt đầu.'
      },
      {
        title: 'Ảnh, video hoặc cả hai',
        body: 'Một số sự kiện cần bộ ảnh cho website và lời mời, số khác cần thêm một đoạn phim ngắn. Chúng tôi bàn bạn cần ảnh, video hay cả hai, và tư liệu sẽ xuất hiện ở đâu. Quyền sử dụng được ghi trong báo giá. Trang trí sự kiện là dịch vụ riêng và được mô tả ở trang Events và Decor. Trang này nói về phần chụp ảnh và quay phim.'
      },
      {
        title: 'Trình tự',
        body: 'Bạn nêu địa điểm, ngày, khung giờ và các phần chương trình cần ghi lại. Chúng tôi thống nhất giờ đến, lối đi trong phòng và người liên hệ tại chỗ. Trong sự kiện, chúng tôi làm việc sao cho chương trình bị gián đoạn ít nhất có thể. Sau đó chúng tôi chọn và chỉnh bản ghi. Cách bàn giao và phạm vi được thống nhất trước.'
      },
      {
        title: 'Chuẩn bị cùng người tổ chức',
        body: 'Một lịch trình ngắn, tên người liên hệ và ghi chú về ánh sáng trong phòng sẽ hữu ích. Nếu có thời gian biểu với các mục cố định, hãy gửi trước. Với tiệc riêng, một mô tả ngắn về trình tự thường là đủ. Yêu cầu đặc biệt, chẳng hạn ảnh nhóm vào một giờ nhất định, nên được thống nhất trước.'
      },
      {
        title: 'Gửi yêu cầu',
        body: 'Để hỏi về ảnh và video sự kiện tại Berlin, hãy nhắn trong chat, gửi tới jonyngo@jlsolutions.info hoặc gọi và nhắn WhatsApp theo số +49 152 33953121. Ghi địa điểm, ngày và điều bản ghi cần thể hiện. JL Solutions làm việc từ Herzbergstraße 128 tại Berlin-Lichtenberg. Báo giá được gửi sau yêu cầu của bạn.'
      }
    ],
    links: [
      { href: '/vi/photo-film/', label: 'Chụp ảnh món ăn tại Berlin' },
      { href: '/vi/food-video-berlin/', label: 'Video món ăn và reel tại Berlin' },
      { href: '/vi/events/', label: 'Sự kiện và trang trí tại Berlin' }
    ]
  }
}

const pages: Record<Locale, Record<string, LongPage>> = { de, en, vi }

export function longPageFor(locale: Locale, route: string) {
  return pages[locale][route] ?? null
}
