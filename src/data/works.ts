// Writing 페이지 목록: 연재와 프로젝트를 종류 구분 없이 최신순으로 (사용자 결정, 2026-12-12)
// 구분은 제목 괄호(〈 〉 연재 글, 《 》 책)와 상태(● 연재 중)로 합니다.
// 새 작품을 추가할 때는 이 배열의 맨 위에 한 덩어리를 추가하면 됩니다.
import type { ImageMetadata } from 'astro';
import type { Lang } from './site';
import { LINKS } from './site';
import newYearCard from '../assets/project-new-year-card.png';
import jalwatsuda from '../assets/book-jalwatsuda.jpg';
import emailLetter from '../assets/project-email-letter.jpg';
import forecast from '../assets/book-forecast.jpg';

type T = Record<Lang, string>;

export interface Work {
  id: string;
  year: number;
  date?: T;               // 카드 첫 줄 날짜. 없으면 타임라인 점이 빈 원으로 표시
  title: T;
  subtitle?: T;
  summary?: T;            // 짧은 소개 (늘 보임)
  intro?: T;              // 긴 작품 소개 (두 줄만 보이고 '작품 소개 더 보기'로 펼침)
  ongoing?: boolean;      // ● 연재 중
  link?: string;          // 밀리로드에서 읽기
  image?: ImageMetadata;
  alt: T;
}

export const WORKS: Work[] = [
  {
    id: 'new-year-card',
    year: 2026,
    date: { ko: '12.1 ~ 2027.1.11', en: 'Dec 1, 2026 – Jan 11, 2027' },
    title: { ko: '연하장 프로젝트', en: "New Year's Card Project" },
    summary: {
      ko: '사연을 들려주시면 위로와 답장을 보내요.',
      en: "Share your story, and I'll send you comfort and a reply.",
    },
    image: newYearCard,
    alt: {
      ko: '연하장 프로젝트 안내 그림. 털모자를 쓴 두더지가 굴 속 책상에서 편지를 쓰는 모습과 “연하장 보내요” 글귀.',
      en: "New Year's Card Project poster: a mole in a knitted hat writing letters at a desk in its burrow, with the words “Sending New Year's cards.”",
    },
  },
  {
    id: 'forecast',
    year: 2026,
    date: { ko: '11.17', en: 'Nov 17' },
    title: { ko: '〈엉터리 일기예보〉', en: '〈A Faulty Forecast〉' },
    summary: {
      ko: '맑을 줄 알았던 마음에 소나비가 쏟아지고, 흐릴 줄 알았던 하루에 뜻밖의 햇살이 비친다. 매번 빗나가는 나라는 일기예보 속에서도 기어코 나만의 봄소풍을 떠나려는 스물셋의 이야기.',
      en: 'A sudden shower falls on a heart I thought would stay clear, and unexpected sunlight breaks through a day I thought would be gray. The story of a twenty-three-year-old who, even inside the always-wrong forecast called “me,” still insists on setting out on a spring picnic of their own.',
    },
    ongoing: true,
    link: LINKS.millieRoadWritings,
    image: forecast,
    alt: {
      ko: '〈엉터리 일기예보〉 표지. 비와 햇살이 함께 내리는 봄날 풀밭에서, 투명 우산을 든 여자가 소풍 돗자리에 앉아 하늘을 올려다본다. 저자 은총.',
      en: 'Cover of A Faulty Forecast: on a spring meadow under both rain and sunlight, a woman holding a clear umbrella sits on a picnic blanket and looks up at the sky.',
    },
  },
  {
    id: 'jalwatsuda',
    year: 2026,
    date: { ko: '11.15', en: 'Nov 15' },
    title: { ko: '《잘 왔수다》', en: '《Jal Watsuda》' },
    subtitle: {
      ko: '제주도에 존재를 찾으러 온 이들에게 건네는 작은 언어',
      en: 'Small words for those who come to Jeju Island in search of their own existence',
    },
    intro: {
      ko: '우리는 단순히 생존하는 데 그치지 않고 진정한 ‘존재’에 대해 생각할 필요가 있다. 친구의 일기장에서 발견한 문장처럼, ‘그냥 살려고 주어진 생이 아닐 테니 존재해보자’는 말은 깊은 울림을 준다. 살아있다는 사실이 곧 존재하는 것과 같지 않다는 점을 깨닫게 된다. 존재하려면 단순히 시간을 보내는 것이 아니라 ‘나’라는 중심에서 삶을 시작해야 한다. 외부에 가치를 의존하면 결코 진정한 존재감을 채울 수 없다는 메시지도 인상적이다. 저자는 존재의 여백을 찾아주고 싶은 마음을 전하며, 자신의 언어가 누군가의 존재 공간을 조금이나마 채워주길 바란다. 그렇다면 우리는 어떻게 ‘나로부터’ 존재하는 삶을 만들어갈 수 있을까요?',
      en: 'We need to think about what it means to truly exist, not merely to survive. Like a sentence found in a friend\'s diary, “This life wasn\'t given to us just to get by, so let\'s exist,” the words resonate deeply. Being alive, we come to realize, is not the same as existing. To exist, we must not simply pass the time but begin our lives from the center that is “I.” Equally striking is the message that as long as we depend on outside approval, we can never fill ourselves with a true sense of being. The author wishes to help readers find the open space of their existence, and hopes these words can fill, if only a little, someone\'s room to be. So how might we build a life that exists “from ourselves”?',
    },
    ongoing: true,
    link: LINKS.bookJalwatsuda,
    image: jalwatsuda,
    alt: {
      ko: '《잘 왔수다》 표지. 흰 종이 질감 위에 세로로 쓴 제목과 유채꽃, 아래에 제주 돌담 그림.',
      en: 'Cover of Jal Watsuda: the title written vertically on white paper with canola flowers, above a drawing of a Jeju stone wall.',
    },
  },
  {
    id: 'email-letter',
    year: 2026,
    title: { ko: '이메일 편지 서비스', en: 'Email Letter Service' },
    summary: {
      ko: '각자에게 필요한 고유한 글로 찾아갑니다',
      en: 'I come to each of you with writing made just for you.',
    },
    image: emailLetter,
    alt: {
      ko: '이메일 편지 서비스 안내 이미지. 창가에 선 작가의 모습 위로 “E-mail Letter, 각자에게 필요한 고유한 글로 찾아갑니다”라는 글귀.',
      en: 'Email Letter Service poster: the writer standing by a window, with the words “E-mail Letter: I come to each of you with writing made just for you.”',
    },
  },
];
