// Traditional carols, each about 15 seconds. A line is its notes (name:beats), the vowel sung on each
// note, and the words shown while it is sung

export type Song = { name: string; beat: number; lines: [notes: string, vowels: string, words: string][] }; // beat in seconds

export const SONGS: Song[] = [
    {
        name: 'Jingle Bells',
        beat: 0.24,
        lines: [
            ['E4:1 E4:1 E4:2 E4:1 E4:1 E4:2', 'i u e i u e', 'Jingle bells, jingle bells,'],
            ['E4:1 G4:1 C4:1.5 D4:.5 E4:4', 'i u o u e', 'jingle all the way!'],
            ['F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5', 'o o u i i u a i u', 'Oh what fun it is to ride in a'],
            ['E4:1 D4:1 D4:1 E4:1 D4:2 G4:2', 'u o o e e e', 'one-horse open sleigh, hey!'],
            ['E4:1 E4:1 E4:2 E4:1 E4:1 E4:2', 'i u e i u e', 'Jingle bells, jingle bells,'],
            ['E4:1 G4:1 C4:1.5 D4:.5 E4:4', 'i u o u e', 'jingle all the way!'],
            ['F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5', 'o o u i i u a i u', 'Oh what fun it is to ride in a'],
            ['G4:1 G4:1 F4:1 D4:1 C4:4', 'u o o e e', 'one-horse open sleigh!'],
        ],
    },
    {
        name: 'Deck the Halls',
        beat: 0.3,
        lines: [
            ['G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1', 'e u o i a u o i', 'Deck the halls with boughs of holly,'],
            ['D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2', 'a a a a a a a a a', 'fa la la la la, la la la la!'],
            ['D4:1.5 E4:.5 F4:1 D4:1 E4:1.5 F4:.5 G4:1 D4:1', 'o i a a e a a e', 'Don we now our gay apparel,'],
            ['E4:.5 F#4:.5 G4:1 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2', 'a a a a a a a a a', 'fa la la, la la la, la la la!'],
            ['G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1', 'o u e u u a a o', 'Troll the ancient Yuletide carol,'],
            ['A4:.5 A4:.5 A4:.5 A4:.5 G4:1.5 F4:.5 E4:1 D4:1 C4:2', 'a a a a a a a a a', 'fa la la la la, la la la la!'],
        ],
    },
    {
        name: 'We Wish You a Merry Christmas',
        beat: 0.31,
        lines: [
            ['G4:1 C5:1 C5:.5 D5:.5 C5:.5 B4:.5 A4:1 A4:1', 'i i u u e i i u', 'We wish you a merry Christmas,'],
            ['A4:1 D5:1 D5:.5 E5:.5 D5:.5 C5:.5 B4:1 G4:1', 'i i u u e i i u', 'we wish you a merry Christmas,'],
            ['G4:1 E5:1 E5:.5 F5:.5 E5:.5 D5:.5 C5:1 A4:1', 'i i u u e i i u', 'we wish you a merry Christmas'],
            ['G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:2', 'a u a i u i', 'and a happy New Year!'],
            ['G4:1 C5:1 C5:1 C5:1 B4:2 B4:1', 'u a i i i u', 'Good tidings we bring to'],
            ['C5:1 B4:1 A4:1 G4:2 D5:1', 'u a o i u', 'you and your kin.'],
            ['E5:1 D5:1 C5:1 G5:1 G4:1 G4:.5 G4:.5', 'i i o i u a u', 'Good tidings for Christmas and a'],
            ['A4:1 D5:1 B4:1 C5:2', 'a i u i', 'happy New Year!'],
        ],
    },
    {
        name: 'Silent Night',
        beat: 0.62,
        lines: [
            ['G4:1.5 A4:.5 G4:1 E4:3', 'a a e a', 'Silent night,'],
            ['G4:1.5 A4:.5 G4:1 E4:3', 'o o i a', 'holy night,'],
            ['D5:2 D5:1 B4:3', 'o i a', 'all is calm,'],
            ['C5:2 C5:1 G4:3', 'o i a', 'all is bright.'],
        ],
    },
    {
        name: 'O Christmas Tree',
        beat: 0.57,
        lines: [
            ['C4:1 F4:.75 F4:.25 F4:1', 'o i a i', 'O Christmas tree,'],
            ['G4:1 A4:.75 A4:.25 A4:1.5', 'o i a i', 'O Christmas tree,'],
            ['A4:.5 G4:.5 A4:.5 A#4:1 E4:1 G4:1 F4:2', 'a a i a o a e', 'how lovely are your branches!'],
            ['C4:1 F4:.75 F4:.25 F4:1', 'o i a i', 'O Christmas tree,'],
            ['G4:1 A4:.75 A4:.25 A4:1.5', 'o i a i', 'O Christmas tree,'],
            ['A4:.5 G4:.5 A4:.5 A#4:1 E4:1 G4:1 F4:2', 'a a a o a a i', 'your leaves are so unchanging!'],
        ],
    },
    {
        name: 'Joy to the World',
        beat: 0.45,
        lines: [
            ['C5:1 B4:.75 A4:.25 G4:1.5 F4:.5 E4:1 D4:1 C4:2', 'o u u u u o i a', 'Joy to the world, the Lord is come!'],
            ['G4:.5 A4:1.5 A4:.5 B4:1.5 B4:.5 C5:2', 'e u i i u i', 'Let earth receive her King;'],
            ['C5:.5 C5:.5 B4:.5 A4:.5 G4:.5 G4:.75 F4:.25 E4:.5', 'e e i a i e i u', 'let every heart prepare Him room,'],
            ['C5:.5 C5:.5 B4:.5 A4:.5 G4:.5 G4:.75 F4:.25 E4:.5', 'e e i a i e i u', 'let every heart prepare Him room,'],
            ['E4:.5 E4:.5 E4:.5 E4:.5 E4:.25 F4:.25 G4:1.5', 'a e e a e u i', 'and heaven and nature sing,'],
            ['G4:.5 C5:1 A4:.5 G4:.75 F4:.25 E4:.5 F4:.5 E4:1 D4:1 C4:2', 'a e e a e e a e u i', 'and heaven and nature sing!'],
        ],
    },
    {
        name: 'Good King Wenceslas',
        beat: 0.3,
        lines: [
            ['G4:1 G4:1 G4:1 A4:1 G4:1 G4:1 D4:2', 'u i e e a u a', 'Good King Wenceslas looked out'],
            ['E4:1 D4:1 E4:1 F#4:1 G4:2 G4:2', 'o u i o i e', 'on the feast of Stephen,'],
            ['G4:1 G4:1 G4:1 A4:1 G4:1 G4:1 D4:2', 'e u o e a a a', 'when the snow lay round about,'],
            ['E4:1 D4:1 E4:1 F#4:1 G4:2 G4:2', 'i a i a i e', 'deep and crisp and even.'],
            ['D5:1 C5:1 B4:1 A4:1 B4:1 A4:1 G4:2', 'a i o u u a a', 'Brightly shone the moon that night,'],
            ['E4:1 D4:1 E4:1 F#4:1 G4:2 G4:2', 'o u o o u e', 'though the frost was cruel.'],
        ],
    },
    {
        name: 'Away in a Manger',
        beat: 0.62,
        lines: [
            ['C5:1 C5:1.5 A#4:.5 A4:1 A4:1 G4:1', 'a e i a e e', 'Away in a manger,'],
            ['F4:1 F4:1 E4:1 D4:1 C4:2', 'o i o a e', 'no crib for a bed,'],
            ['C4:1 C4:1.5 D4:.5 C4:1 C4:1 G4:1', 'u i u o i u', 'the little Lord Jesus'],
            ['E4:1 D4:1 C4:1 F4:1 A4:2', 'e a i i e', 'laid down His sweet head.'],
        ],
    },
    {
        name: 'God Rest Ye Merry Gentlemen',
        beat: 0.3,
        lines: [
            ['E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1', 'o e i e i e u e', 'God rest ye merry, gentlemen,'],
            ['D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3', 'e o i u i a', 'let nothing you dismay,'],
            ['E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1', 'i e e a a a i o', 'remember Christ our Savior'],
            ['D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3', 'u o o i u a', 'was born on Christmas Day,'],
            ['B4:1 C5:1 A4:1 B4:1 C5:1 D5:1 E5:1 B4:1', 'u a u a u a a a', "to save us all from Satan's pow'r"],
            ['A4:1 G4:1 E4:1 F#4:1 G4:1 A4:3', 'e i e o a a', 'when we were gone astray.'],
        ],
    },
    {
        name: 'The First Noel',
        beat: 0.6,
        lines: [
            ['F#4:.5 E4:.5 D4:1.5 E4:.5 F#4:.5 G4:.5 A4:2', 'u u u o o o e', 'The first Noel'],
            ['B4:.5 C#5:.5 D5:1 C#5:1 B4:1 A4:2', 'u a e i i a', 'the angel did say'],
            ['B4:.5 C#5:.5 D5:1 C#5:1 B4:1 A4:1 B4:1', 'o u e u o e e', 'was to certain poor shepherds'],
            ['C#5:1 D5:1 A4:1 G4:1 F#4:2', 'i i a e a', 'in fields as they lay.'],
        ],
    },
    {
        name: 'O Come, All Ye Faithful',
        beat: 0.52,
        lines: [
            ['G4:1 G4:2 D4:1 G4:1 A4:2 D4:2', 'o u o i a u', 'O come, all ye faithful,'],
            ['B4:1 A4:1 B4:1 C5:1 B4:2 A4:1', 'o u a a u a', 'joyful and triumphant,'],
            ['G4:1 F#4:1 E4:1 F#4:1 G4:1 A4:1', 'o u i o u i', 'O come ye, O come ye'],
            ['F#4:2 E4:1.5 D4:.5 D4:2', 'u e e e', 'to Bethlehem!'],
        ],
    },
    {
        name: 'Hark! The Herald Angels Sing',
        beat: 0.45,
        lines: [
            ['D4:1 G4:1 G4:1.5 F#4:.5 G4:1 B4:1 B4:1 A4:1', 'a u e a a e i i', 'Hark! the herald angels sing,'],
            ['D5:1 D5:1 D5:1.5 C5:.5 B4:1 A4:1 B4:2', 'o i u u u o i', 'glory to the newborn King!'],
            ['D4:1 G4:1 G4:1.5 F#4:.5 G4:1 B4:1 B4:1 A4:1', 'i o u a e i a a', 'Peace on earth and mercy mild,'],
            ['D5:1 A4:1 A4:1.5 F#4:.5 F#4:1 E4:1 D4:2', 'o a i e e o a', 'God and sinners reconciled.'],
        ],
    },
    {
        name: 'Angels We Have Heard on High',
        beat: 0.45,
        lines: [
            ['A4:1 A4:1 A4:1 C5:1 C5:1.5 A#4:.5 A4:2', 'e e i a e o a', 'Angels we have heard on high,'],
            ['A4:1 G4:1 A4:1 C5:1 A4:1.5 G4:.5 F4:2', 'i i i i o u a', "sweetly singing o'er the plains,"],
            ['A4:1 A4:1 A4:1 C5:1 C5:1.5 A#4:.5 A4:2', 'a u a e i i a', 'and the mountains in reply'],
            ['A4:1 G4:1 A4:1 C5:1 A4:1.5 G4:.5 F4:2', 'e o i e o u a', 'echoing their joyous strains.'],
        ],
    },
    {
        name: 'We Three Kings',
        beat: 0.3,
        lines: [
            ['B4:2 A4:1 G4:2 E4:1 F#4:1 G4:1 F#4:1 E4:3', 'i i i o o i e a', 'We three kings of Orient are,'],
            ['B4:2 A4:1 G4:2 E4:1 F#4:1 G4:1 F#4:1 E4:3', 'e i i i a e a a', 'bearing gifts we traverse afar.'],
            ['B4:2 A4:1 G4:2 E4:1 F#4:1 G4:1 F#4:1 E4:3', 'o a i o e e e a', 'Born a king on Bethlehem plain,'],
            ['B4:2 A4:1 G4:2 E4:1 F#4:1 G4:1 F#4:1 E4:3', 'o a i u a i a e', 'gold I bring to crown Him again.'],
        ],
    },
    {
        name: 'Ding Dong Merrily on High',
        beat: 0.35,
        lines: [
            ['G4:1 G4:1 A4:1 G4:1 F#4:1 E4:1 D4:2', 'i o e i i o a', 'Ding dong! merrily on high'],
            ['D4:1 E4:1.5 G4:.5 G4:1 F#4:1 G4:2 G4:2', 'i e u e a i i', "in heav'n the bells are ringing."],
            ['D5:1 C5:.5 B4:.5 C5:.5 D5:.5 B4:1 C5:1 B4:.5 A4:.5 B4:.5 C5:.5 A4:1 B4:1 A4:.5 G4:.5 A4:.5 B4:.5 G4:1 A4:1 G4:.5 F#4:.5 G4:.5 A4:.5 D4:1', 'o o o o o o o o o o o o o o o o o o o o o o o o', 'Glo - - - ria,'],
            ['D4:1 G4:1 A4:1 B4:2 B4:1 A4:2 G4:2', 'o a a i e e i', 'hosanna in excelsis!'],
        ],
    },
    {
        name: 'Auld Lang Syne',
        beat: 0.47,
        lines: [
            ['C4:1 F4:1.5 E4:.5 F4:1 A4:1 G4:1.5 F4:.5 G4:1', 'u o a a a i o o', 'Should auld acquaintance be forgot'],
            ['A4:1 F4:1.5 F4:.5 A4:1 C5:1 D5:3', 'a e e o u a', 'and never brought to mind?'],
            ['D5:1 C5:1.5 A4:.5 A4:1 F4:1 G4:1.5 F4:.5 G4:1', 'u o a a a i o o', 'Should auld acquaintance be forgot'],
            ['A4:1 F4:1.5 D4:.5 D4:1 C4:1 F4:3', 'a a o o a a', 'and days of auld lang syne?'],
        ],
    },
];
