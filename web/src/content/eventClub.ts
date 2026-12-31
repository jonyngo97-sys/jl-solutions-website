export const eventClubName = 'CODE9 Club'

export function eventClubIntro(locale: 'de' | 'en' | 'vi') {
  if (locale === 'en') {
    return `In 2024 we were booked very often as freelancers at ${eventClubName} for events of the Asian scene in Berlin.`
  }
  if (locale === 'vi') {
    return `Năm 2024, chúng tôi được đặt lịch rất thường xuyên với vai trò freelancer tại ${eventClubName} cho các sự kiện của cộng đồng châu Á ở Berlin.`
  }
  return `2024 wurden wir als Freelancer im ${eventClubName} sehr oft für Events der asiatischen Szene in Berlin gebucht.`
}

export function eventClubFaq(locale: 'de' | 'en' | 'vi') {
  if (locale === 'en') {
    return `Yes. We photograph and film events in Berlin, for example seminars and celebrations. In 2024 we were also booked as freelancers at ${eventClubName} for events of the Asian scene in Berlin.`
  }
  if (locale === 'vi') {
    return `Có. Chúng tôi chụp ảnh và quay phim sự kiện tại Berlin, ví dụ hội thảo và buổi tiệc. Năm 2024, chúng tôi cũng được đặt lịch với vai trò freelancer tại ${eventClubName} cho các sự kiện của cộng đồng châu Á ở Berlin.`
  }
  return `Ja. Wir fotografieren und filmen Events in Berlin, zum Beispiel Seminare und Feiern. 2024 wurden wir außerdem als Freelancer im ${eventClubName} für Events der asiatischen Szene in Berlin gebucht.`
}
