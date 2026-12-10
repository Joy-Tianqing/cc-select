import type {
  CelebrityPickList,
  CriterionCatalog,
  CriterionFilm,
} from '../types/criterion';

export interface RoleFacetSummary {
  role: string;
  roleZh: string;
  count: number;
}

/**
 * Lightweight initial bootstrap catalog containing the 18 curated featured lists
 * and their 179 referenced editions (including full box-set film rosters),
 * plus full-archive counts & role facets.
 * The complete 713-list / 1,207-edition archive is lazy-loaded on demand.
 */
export const FEATURED_LISTS: CelebrityPickList[] = [
  {
    "id": "closet-530",
    "criterionId": 530,
    "listType": "closet-picks",
    "celebrityName": "Bong Joon Ho",
    "celebrityNames": [
      "Bong Joon Ho"
    ],
    "celebrityNameZh": "奉俊昊",
    "role": "Director",
    "roleZh": "导演",
    "listTitle": "Bong Joon Ho’s Closet Picks",
    "dateLabel": "Jun 27, 2014",
    "publishedYear": 2014,
    "portraitUrl": "https://images.criterion.com/images/5304-8c313a476431de0c867bafeaad2c7474/GOvb5QEFbUbXHXem6T5ed6bM8M1t7M_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/5304-8c313a476431de0c867bafeaad2c7474/GOvb5QEFbUbXHXem6T5ed6bM8M1t7M_original.jpg",
    "introNote": "The celebrated filmmaker talks about Nastassja Kinski’s Korean fanbase, his favorite of Akira Kurosawa’s Shakespeare adaptations, and the DVD that Park Chan-wook swiped from him.",
    "officialListUrl": "https://www.criterion.com/shop/collection/530-bong-joon-ho-s-closet-picks",
    "picks": [
      {
        "filmId": "film-28594",
        "order": 1
      },
      {
        "filmId": "film-284",
        "order": 2
      },
      {
        "filmId": "film-735",
        "order": 3
      },
      {
        "filmId": "film-344",
        "order": 4
      },
      {
        "filmId": "film-370",
        "order": 5
      },
      {
        "filmId": "film-565",
        "order": 6
      },
      {
        "filmId": "boxset-720",
        "order": 7
      },
      {
        "filmId": "film-28034",
        "order": 8
      },
      {
        "filmId": "film-27534",
        "order": 9
      },
      {
        "filmId": "film-28426",
        "order": 10
      },
      {
        "filmId": "film-28051",
        "order": 11
      }
    ],
    "vimeoUrl": "https://vimeo.com/769120341"
  },
  {
    "id": "closet-645",
    "criterionId": 645,
    "listType": "closet-picks",
    "celebrityName": "Guillermo del Toro",
    "celebrityNames": [
      "Guillermo del Toro"
    ],
    "celebrityNameZh": "吉尔莫·德尔·托罗",
    "role": "Director",
    "roleZh": "导演",
    "listTitle": "Guillermo del Toro’s Closet Picks",
    "dateLabel": "Sep 22, 2010",
    "publishedYear": 2010,
    "portraitUrl": "https://images.criterion.com/images/5861-a6ad4f3d5b9ff8b91beadce7674f4176/X21HYmeIX3cgwCw5Gh6w3FHewbrodP_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/5861-a6ad4f3d5b9ff8b91beadce7674f4176/X21HYmeIX3cgwCw5Gh6w3FHewbrodP_original.jpg",
    "introNote": "In the very first entry in our Closet Picks series, shot in 2010, the director of Pan’s Labyrinth selects favorite films by Stanley Donen, Terrence Malick, and Ingmar Bergman.",
    "officialListUrl": "https://www.criterion.com/shop/collection/645-guillermo-del-toro-s-closet-picks",
    "picks": [
      {
        "filmId": "film-233",
        "order": 1
      },
      {
        "filmId": "film-151",
        "order": 2
      },
      {
        "filmId": "film-603",
        "order": 3
      },
      {
        "filmId": "film-2104",
        "order": 4
      },
      {
        "filmId": "film-27513",
        "order": 5
      },
      {
        "filmId": "film-27521",
        "order": 6
      },
      {
        "filmId": "film-404",
        "order": 7
      },
      {
        "filmId": "film-27522",
        "order": 8
      }
    ],
    "vimeoUrl": "https://vimeo.com/769121526"
  },
  {
    "id": "closet-984",
    "criterionId": 984,
    "listType": "closet-picks",
    "celebrityName": "Christopher Nolan",
    "celebrityNames": [
      "Christopher Nolan"
    ],
    "celebrityNameZh": "克里斯托弗·诺兰",
    "role": "Director",
    "roleZh": "导演",
    "listTitle": "Christopher Nolan’s Closet Picks",
    "dateLabel": "Jun 19, 2026",
    "publishedYear": 2026,
    "portraitUrl": "https://images.criterion.com/images/7464-09b18d812056672fa01bc5198688c59e/U07Gu6WsxFi8QWArPtkmsaJzzWOojS_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/7464-09b18d812056672fa01bc5198688c59e/U07Gu6WsxFi8QWArPtkmsaJzzWOojS_original.jpg",
    "introNote": "The filmmaker shares how The Testament of Dr. Mabuse influenced The Dark Knight, talks about the importance of Martin Scorsese’s World Cinema Project, and praises the way David Lynch evokes dream logic on-screen.",
    "officialListUrl": "https://www.criterion.com/shop/collection/984-christopher-nolan-s-closet-picks",
    "picks": [
      {
        "filmId": "boxset-334",
        "order": 1
      },
      {
        "filmId": "boxset-558",
        "order": 2
      },
      {
        "filmId": "film-599",
        "order": 3
      },
      {
        "filmId": "film-767",
        "order": 4
      },
      {
        "filmId": "film-721",
        "order": 5
      },
      {
        "filmId": "boxset-1145",
        "order": 6
      },
      {
        "filmId": "film-30616",
        "order": 7
      },
      {
        "filmId": "boxset-3506",
        "order": 8
      },
      {
        "filmId": "film-33245",
        "order": 9
      },
      {
        "filmId": "film-31590",
        "order": 10
      },
      {
        "filmId": "boxset-934",
        "order": 11
      },
      {
        "filmId": "film-28835",
        "order": 12
      },
      {
        "filmId": "film-28820",
        "order": 13
      },
      {
        "filmId": "film-31627",
        "order": 14
      },
      {
        "filmId": "film-28685",
        "order": 15
      },
      {
        "filmId": "film-32250",
        "order": 16
      }
    ],
    "vimeoUrl": "https://vimeo.com/1212683455"
  },
  {
    "id": "closet-944",
    "criterionId": 944,
    "listType": "closet-picks",
    "celebrityName": "Sofia Coppola & Marc Jacobs",
    "celebrityNames": [
      "Sofia Coppola",
      "Marc Jacobs"
    ],
    "celebrityNameZh": "索菲亚·科波拉与马克·雅可布",
    "role": "Director & Designer",
    "roleZh": "导演与设计师",
    "listTitle": "Sofia Coppola & Marc Jacobs’s Closet Picks",
    "dateLabel": "Mar 3, 2026",
    "publishedYear": 2026,
    "portraitUrl": "https://images.criterion.com/images/7275-b38a442d84c3ded32e4521ead1ee1aec/4TmihJzynTj6A6cP9hZdyklVJgZD3j_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/7275-b38a442d84c3ded32e4521ead1ee1aec/4TmihJzynTj6A6cP9hZdyklVJgZD3j_original.jpg",
    "introNote": "The longtime friends and collaborators praise The Bitter Tears of Petra von Kant and Klute as two of the most fashionable films of all time, share in their terror of Funny Games, and recommend favorites to each other like Flow and I Knew Her Well.",
    "officialListUrl": "https://www.criterion.com/shop/collection/944-sofia-coppola-marc-jacobs-s-closet-picks",
    "picks": [
      {
        "filmId": "film-664",
        "order": 1
      },
      {
        "filmId": "film-246",
        "order": 2
      },
      {
        "filmId": "film-28561",
        "order": 3
      },
      {
        "filmId": "film-27953",
        "order": 4
      },
      {
        "filmId": "film-29647",
        "order": 5
      },
      {
        "filmId": "film-28704",
        "order": 6
      },
      {
        "filmId": "film-28708",
        "order": 7
      },
      {
        "filmId": "film-29336",
        "order": 8
      },
      {
        "filmId": "film-29632",
        "order": 9
      },
      {
        "filmId": "film-27638",
        "order": 10
      },
      {
        "filmId": "film-28600",
        "order": 11
      },
      {
        "filmId": "boxset-1145",
        "order": 12
      },
      {
        "filmId": "film-27949",
        "order": 13
      },
      {
        "filmId": "film-34685",
        "order": 14
      },
      {
        "filmId": "film-34102",
        "order": 15
      },
      {
        "filmId": "boxset-7581",
        "order": 16
      },
      {
        "filmId": "film-28986",
        "order": 17
      },
      {
        "filmId": "film-28836",
        "order": 18
      },
      {
        "filmId": "film-30464",
        "order": 19
      },
      {
        "filmId": "film-30526",
        "order": 20
      }
    ],
    "vimeoUrl": "https://vimeo.com/1177719913"
  },
  {
    "id": "closet-887",
    "criterionId": 887,
    "listType": "closet-picks",
    "celebrityName": "Edgar Wright",
    "celebrityNames": [
      "Edgar Wright"
    ],
    "celebrityNameZh": "埃德加·赖特",
    "role": "Director",
    "roleZh": "导演",
    "listTitle": "Edgar Wright’s Closet Picks",
    "dateLabel": "Oct 10, 2025",
    "publishedYear": 2025,
    "portraitUrl": "https://images.criterion.com/images/6990-2c82662ed771188532b1a2096143f134/1Otz6AmWaGUSKLkU0VoKjMNkE6Z4Lz_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/6990-2c82662ed771188532b1a2096143f134/1Otz6AmWaGUSKLkU0VoKjMNkE6Z4Lz_original.jpg",
    "introNote": "The writer and director returns to the Criterion Closet, where he talks about a moment from Black Narcissus that’s ingrained in his memory, shares what he loves about Max Ophuls and The Earrings of Madame de . . ., and reflects on how Richard Lester captured lightning in a bottle with A Hard Day’s Night.",
    "officialListUrl": "https://www.criterion.com/shop/collection/887-edgar-wright-s-closet-picks",
    "picks": [
      {
        "filmId": "film-632",
        "order": 1
      },
      {
        "filmId": "film-27603",
        "order": 2
      },
      {
        "filmId": "film-28547",
        "order": 3
      },
      {
        "filmId": "boxset-7974",
        "order": 4
      },
      {
        "filmId": "boxset-769",
        "order": 5
      },
      {
        "filmId": "film-571",
        "order": 6
      },
      {
        "filmId": "boxset-1554",
        "order": 7
      }
    ],
    "vimeoUrl": "https://vimeo.com/1135378192"
  },
  {
    "id": "closet-470",
    "criterionId": 470,
    "listType": "closet-picks",
    "celebrityName": "Barry Jenkins",
    "celebrityNames": [
      "Barry Jenkins"
    ],
    "celebrityNameZh": "巴里·詹金斯",
    "role": "Director",
    "roleZh": "导演",
    "listTitle": "Barry Jenkins’s Closet Picks",
    "dateLabel": "Sep 24, 2016",
    "publishedYear": 2016,
    "portraitUrl": "https://images.criterion.com/images/5061-3059eb9923c5d2022eae451f0007a64b/ijxPicAs0Lqe0ggxnvrDF67v95gkIw_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/5061-3059eb9923c5d2022eae451f0007a64b/ijxPicAs0Lqe0ggxnvrDF67v95gkIw_original.jpg",
    "introNote": "The first Criterion Barry Jenkins ever owned was Ratcatcher. (The second was George Washington.) He also loves Cassavetes, Kieślowski, and Demy.",
    "officialListUrl": "https://www.criterion.com/shop/collection/470-barry-jenkins-s-closet-picks",
    "picks": [
      {
        "filmId": "boxset-1145",
        "order": 1
      },
      {
        "filmId": "film-27783",
        "order": 2
      },
      {
        "filmId": "boxset-558",
        "order": 3
      },
      {
        "filmId": "film-28661",
        "order": 4
      },
      {
        "filmId": "boxset-844",
        "order": 5
      },
      {
        "filmId": "film-216",
        "order": 6
      },
      {
        "filmId": "film-28852",
        "order": 7
      },
      {
        "filmId": "film-548",
        "order": 8
      },
      {
        "filmId": "film-2364",
        "order": 9
      },
      {
        "filmId": "film-28113",
        "order": 10
      },
      {
        "filmId": "film-716",
        "order": 11
      },
      {
        "filmId": "film-691",
        "order": 12
      },
      {
        "filmId": "film-307",
        "order": 13
      },
      {
        "filmId": "film-268",
        "order": 14
      },
      {
        "filmId": "boxset-1055",
        "order": 15
      },
      {
        "filmId": "boxset-1069",
        "order": 16
      },
      {
        "filmId": "film-28596",
        "order": 17
      }
    ],
    "vimeoUrl": "https://vimeo.com/769945053"
  },
  {
    "id": "closet-634",
    "criterionId": 634,
    "listType": "closet-picks",
    "celebrityName": "Wim Wenders",
    "celebrityNames": [
      "Wim Wenders"
    ],
    "celebrityNameZh": "维姆·文德斯",
    "role": "Director",
    "roleZh": "导演",
    "listTitle": "Wim Wenders’ Closet Picks",
    "dateLabel": "Dec 7, 2023",
    "publishedYear": 2023,
    "portraitUrl": "https://images.criterion.com/images/5818-ff087884bbac953712ecbb0be13de128/87DHYlJN4zXNVAGVwC0ufZdnYCFXWv_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/5818-ff087884bbac953712ecbb0be13de128/87DHYlJN4zXNVAGVwC0ufZdnYCFXWv_original.jpg",
    "introNote": "The legendary auteur returns to the Criterion Closet, where he selects new editions of favorite films like Down by Law and Wanda, talks about Kurosawa’s genius for recreating weather on-screen, and shouts out his former assistant director Claire Denis.",
    "officialListUrl": "https://www.criterion.com/shop/collection/634-wim-wenders-closet-picks",
    "picks": [
      {
        "filmId": "boxset-369",
        "order": 1
      },
      {
        "filmId": "film-719",
        "order": 2
      },
      {
        "filmId": "film-151",
        "order": 3
      },
      {
        "filmId": "film-29011",
        "order": 4
      },
      {
        "filmId": "boxset-1069",
        "order": 5
      },
      {
        "filmId": "film-948",
        "order": 6
      },
      {
        "filmId": "film-29450",
        "order": 7
      },
      {
        "filmId": "film-29646",
        "order": 8
      },
      {
        "filmId": "film-28767",
        "order": 9
      },
      {
        "filmId": "film-455",
        "order": 10
      },
      {
        "filmId": "film-456",
        "order": 11
      }
    ],
    "vimeoUrl": "https://vimeo.com/922549736"
  },
  {
    "id": "closet-618",
    "criterionId": 618,
    "listType": "closet-picks",
    "celebrityName": "Willem Dafoe",
    "celebrityNames": [
      "Willem Dafoe"
    ],
    "celebrityNameZh": "威廉·达福",
    "role": "Actor",
    "roleZh": "演员",
    "listTitle": "Willem Dafoe’s Closet Picks",
    "dateLabel": "Dec 7, 2023",
    "publishedYear": 2023,
    "portraitUrl": "https://images.criterion.com/images/5758-cb190e959284814bed866832b17b2253/x8bESFEq5klT2RmVWvrvVf44vkkLf7_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/5758-cb190e959284814bed866832b17b2253/x8bESFEq5klT2RmVWvrvVf44vkkLf7_original.jpg",
    "introNote": "The acclaimed actor shares his deep connection to Onibaba, praises Isabelle Huppert and her performance in The Piano Teacher, recalls Gate of Flesh’s influence on the Wooster Group, and selects a few of his collaborations with Wes Anderson and Martin Scorsese.",
    "officialListUrl": "https://www.criterion.com/shop/collection/618-willem-dafoe-s-closet-picks",
    "picks": [
      {
        "filmId": "film-665",
        "order": 1
      },
      {
        "filmId": "film-790",
        "order": 2
      },
      {
        "filmId": "film-229",
        "order": 3
      },
      {
        "filmId": "film-342",
        "order": 4
      },
      {
        "filmId": "film-863",
        "order": 5
      },
      {
        "filmId": "boxset-982",
        "order": 6
      },
      {
        "filmId": "film-27914",
        "order": 7
      },
      {
        "filmId": "film-28894",
        "order": 8
      },
      {
        "filmId": "film-28739",
        "order": 9
      },
      {
        "filmId": "film-150",
        "order": 10
      },
      {
        "filmId": "film-612",
        "order": 11
      },
      {
        "filmId": "film-741",
        "order": 12
      }
    ],
    "vimeoUrl": "https://vimeo.com/895001049"
  },
  {
    "id": "closet-575",
    "criterionId": 575,
    "listType": "closet-picks",
    "celebrityName": "Park Chan-wook",
    "celebrityNames": [
      "Park Chan-wook"
    ],
    "celebrityNameZh": "朴赞郁",
    "role": "Director",
    "roleZh": "导演",
    "listTitle": "Park Chan-wook’s Closet Picks",
    "dateLabel": "Oct 31, 2022",
    "publishedYear": 2022,
    "portraitUrl": "https://images.criterion.com/images/5499-55564757f9d0bc7c6093024a489f1a64/wddwsN8LLbglFFvWxPvae5dIaaxMqD_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/5499-55564757f9d0bc7c6093024a489f1a64/wddwsN8LLbglFFvWxPvae5dIaaxMqD_original.jpg",
    "introNote": "The director of Oldboy and Decision to Leave talks about the influence of Ingmar Bergman, his complicated feelings about The Makioka Sisters, the way Mike Leigh works with actors, and his admiration for Don Siegel’s films.",
    "officialListUrl": "https://www.criterion.com/shop/collection/575-park-chan-wook-s-closet-picks",
    "picks": [
      {
        "filmId": "film-27521",
        "order": 1
      },
      {
        "filmId": "film-1454",
        "order": 2
      },
      {
        "filmId": "film-980",
        "order": 3
      },
      {
        "filmId": "film-27619",
        "order": 4
      },
      {
        "filmId": "film-27561",
        "order": 5
      },
      {
        "filmId": "film-27816",
        "order": 6
      },
      {
        "filmId": "boxset-2648",
        "order": 7
      },
      {
        "filmId": "film-27982",
        "order": 8
      },
      {
        "filmId": "film-28111",
        "order": 9
      },
      {
        "filmId": "film-28551",
        "order": 10
      },
      {
        "filmId": "film-27979",
        "order": 11
      },
      {
        "filmId": "film-345",
        "order": 12
      }
    ],
    "vimeoUrl": "https://vimeo.com/853427660"
  },
  {
    "id": "closet-771",
    "criterionId": 771,
    "listType": "closet-picks",
    "celebrityName": "Denis Villeneuve",
    "celebrityNames": [
      "Denis Villeneuve"
    ],
    "celebrityNameZh": "丹尼斯·维伦纽瓦",
    "role": "Director",
    "roleZh": "导演",
    "listTitle": "Denis Villeneuve’s Closet Picks",
    "dateLabel": "Dec 2, 2024",
    "publishedYear": 2024,
    "portraitUrl": "https://images.criterion.com/images/6426-a4f706f72e9b3c0c38b291b660c80e93/X4AyLEBQCSy89ANpnwCmRjDrBkVBYG_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/6426-a4f706f72e9b3c0c38b291b660c80e93/X4AyLEBQCSy89ANpnwCmRjDrBkVBYG_original.jpg",
    "introNote": "The director and cowriter of Dune draws connections between the ways Krzysztof Kieślowski and Ingmar Bergman captured women on-screen, shares why Che is his favorite Steven Soderbergh film, and talks about how Lars von Trier broke the codes of cinema with Europa.",
    "officialListUrl": "https://www.criterion.com/shop/collection/771-denis-villeneuve-s-closet-picks",
    "picks": [
      {
        "filmId": "boxset-844",
        "order": 1
      },
      {
        "filmId": "boxset-89",
        "order": 2
      },
      {
        "filmId": "film-20987",
        "order": 3
      },
      {
        "filmId": "film-370",
        "order": 4
      },
      {
        "filmId": "boxset-6344",
        "order": 5
      },
      {
        "filmId": "film-28038",
        "order": 6
      },
      {
        "filmId": "film-165",
        "order": 7
      }
    ],
    "vimeoUrl": "https://vimeo.com/1049088785"
  },
  {
    "id": "closet-666",
    "criterionId": 666,
    "listType": "closet-picks",
    "celebrityName": "Ayo Edebiri",
    "celebrityNames": [
      "Ayo Edebiri"
    ],
    "celebrityNameZh": "阿尤·艾德维利",
    "role": "Actor",
    "roleZh": "演员",
    "listTitle": "Ayo Edebiri’s Closet Picks",
    "dateLabel": "Jun 17, 2024",
    "publishedYear": 2024,
    "portraitUrl": "https://images.criterion.com/images/5956-5ebd0a5920925a1aebb58d09274da3f5/ssF5CNKeE4mX2L1SlOiSmFIGxaM8oU_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/5956-5ebd0a5920925a1aebb58d09274da3f5/ssF5CNKeE4mX2L1SlOiSmFIGxaM8oU_original.jpg",
    "introNote": "The actor shares her love for sexy and stylish heist movies like Charade and Thief; praises the work of Juzo Itami (whom she calls “the G.O.A.T.”) and his wife, Nobuko Miyamoto; and talks about the African American surrealist imagery in To Sleep with Anger.",
    "officialListUrl": "https://www.criterion.com/shop/collection/666-ayo-edebiri-s-closet-picks",
    "picks": [
      {
        "filmId": "film-543",
        "order": 1
      },
      {
        "filmId": "film-603",
        "order": 2
      },
      {
        "filmId": "film-594",
        "order": 3
      },
      {
        "filmId": "film-28024",
        "order": 4
      },
      {
        "filmId": "film-28879",
        "order": 5
      },
      {
        "filmId": "film-29567",
        "order": 6
      },
      {
        "filmId": "film-32158",
        "order": 7
      }
    ],
    "vimeoUrl": "https://vimeo.com/973176833"
  },
  {
    "id": "closet-486",
    "criterionId": 486,
    "listType": "closet-picks",
    "celebrityName": "Cate Blanchett and Todd Field",
    "celebrityNames": [
      "Cate Blanchett",
      "Todd Field"
    ],
    "celebrityNameZh": "凯特·布兰切特与托德·菲尔德",
    "role": "Actor & Director",
    "roleZh": "演员与导演",
    "listTitle": "Cate Blanchett and Todd Field’s Closet Picks",
    "dateLabel": "Oct 4, 2022",
    "publishedYear": 2022,
    "portraitUrl": "https://images.criterion.com/images/5105-7f372c74eb8fbde341988d55c10b17b7/yIOpV4Gw0fT2jsqVare10HlGjJZGEH_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/5105-7f372c74eb8fbde341988d55c10b17b7/yIOpV4Gw0fT2jsqVare10HlGjJZGEH_original.jpg",
    "introNote": "The director and the lead actor of Tár swap movie recommendations and battle over the Essential Fellini box set.",
    "officialListUrl": "https://www.criterion.com/shop/collection/486-cate-blanchett-and-todd-field-s-closet-picks",
    "picks": [
      {
        "filmId": "film-29103",
        "order": 1
      },
      {
        "filmId": "film-28788",
        "order": 2
      },
      {
        "filmId": "film-32355",
        "order": 3
      },
      {
        "filmId": "film-880",
        "order": 4
      },
      {
        "filmId": "film-561",
        "order": 5
      },
      {
        "filmId": "film-28609",
        "order": 6
      },
      {
        "filmId": "film-547",
        "order": 7
      },
      {
        "filmId": "film-27969",
        "order": 8
      },
      {
        "filmId": "film-27673",
        "order": 9
      },
      {
        "filmId": "film-27638",
        "order": 10
      },
      {
        "filmId": "boxset-1427",
        "order": 11
      },
      {
        "filmId": "boxset-3626",
        "order": 12
      },
      {
        "filmId": "film-352",
        "order": 13
      },
      {
        "filmId": "film-27848",
        "order": 14
      },
      {
        "filmId": "film-28646",
        "order": 15
      },
      {
        "filmId": "film-1093",
        "order": 16
      }
    ],
    "vimeoUrl": "https://vimeo.com/761963462"
  },
  {
    "id": "closet-823",
    "criterionId": 823,
    "listType": "closet-picks",
    "celebrityName": "Michael Cera",
    "celebrityNames": [
      "Michael Cera"
    ],
    "celebrityNameZh": "迈克尔·塞拉",
    "role": "Actor",
    "roleZh": "演员",
    "listTitle": "Michael Cera’s Closet Picks",
    "dateLabel": "May 13, 2025",
    "publishedYear": 2025,
    "portraitUrl": "https://images.criterion.com/images/6680-df0fa776140880a0831a25006073dc6e/gUYYGAdVoMaymdtfQaje48AZil3XJh_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/6680-df0fa776140880a0831a25006073dc6e/gUYYGAdVoMaymdtfQaje48AZil3XJh_original.jpg",
    "introNote": "The actor returns to the Criterion Closet, where he selects a few movies to watch with his kids, talks about his magical experience viewing Hobson’s Choice, and picks up a new edition of a film by his favorite director, Abbas Kiarostami.",
    "officialListUrl": "https://www.criterion.com/shop/collection/823-michael-cera-s-closet-picks",
    "picks": [
      {
        "filmId": "boxset-1069",
        "order": 1
      },
      {
        "filmId": "film-33246",
        "order": 2
      },
      {
        "filmId": "film-1078",
        "order": 3
      },
      {
        "filmId": "boxset-7581",
        "order": 4
      },
      {
        "filmId": "film-33280",
        "order": 5
      },
      {
        "filmId": "film-30369",
        "order": 6
      },
      {
        "filmId": "film-34891",
        "order": 7
      },
      {
        "filmId": "film-30085",
        "order": 8
      },
      {
        "filmId": "film-150",
        "order": 9
      }
    ],
    "vimeoUrl": "https://vimeo.com/1089112686"
  },
  {
    "id": "closet-652",
    "criterionId": 652,
    "listType": "closet-picks",
    "celebrityName": "Ryusuke Hamaguchi",
    "celebrityNames": [
      "Ryusuke Hamaguchi"
    ],
    "celebrityNameZh": "滨口龙介",
    "role": "Director",
    "roleZh": "导演",
    "listTitle": "Ryusuke Hamaguchi’s Closet Picks",
    "dateLabel": "May 3, 2024",
    "publishedYear": 2024,
    "portraitUrl": "https://images.criterion.com/images/5916-b2ea1f3ff2a543968b157bbb1cde166f/ej0teG1hBVvu5WhMhExgoPtH50Q1fy_original.png",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/5916-b2ea1f3ff2a543968b157bbb1cde166f/ej0teG1hBVvu5WhMhExgoPtH50Q1fy_original.png",
    "introNote": "The Oscar-winning writer and director talks about Army of Shadows and Jean-Pierre Melville’s cinema of betrayal, shares his love for Denis Lavant’s dancing in Beau travail, and selects favorites by Yasujiro Ozu, Ernst Lubitsch, and Nicholas Ray.",
    "officialListUrl": "https://www.criterion.com/shop/collection/652-ryusuke-hamaguchi-s-closet-picks",
    "picks": [
      {
        "filmId": "film-298",
        "order": 1
      },
      {
        "filmId": "film-153",
        "order": 2
      },
      {
        "filmId": "film-216",
        "order": 3
      },
      {
        "filmId": "film-27975",
        "order": 4
      },
      {
        "filmId": "film-29646",
        "order": 5
      },
      {
        "filmId": "film-28767",
        "order": 6
      },
      {
        "filmId": "boxset-558",
        "order": 7
      },
      {
        "filmId": "film-878",
        "order": 8
      },
      {
        "filmId": "boxset-369",
        "order": 9
      },
      {
        "filmId": "boxset-1055",
        "order": 10
      },
      {
        "filmId": "film-28047",
        "order": 11
      },
      {
        "filmId": "film-1929",
        "order": 12
      },
      {
        "filmId": "film-348",
        "order": 13
      },
      {
        "filmId": "film-27666",
        "order": 14
      },
      {
        "filmId": "film-28570",
        "order": 15
      }
    ],
    "vimeoUrl": "https://vimeo.com/944930902"
  },
  {
    "id": "closet-647",
    "criterionId": 647,
    "listType": "closet-picks",
    "celebrityName": "Maya and Ethan Hawke",
    "celebrityNames": [
      "Maya Hawke",
      "Ethan Hawke"
    ],
    "celebrityNameZh": "玛雅·霍克与伊桑·霍克",
    "role": "Actor & Director",
    "roleZh": "演员与导演",
    "listTitle": "Maya and Ethan Hawke’s Closet Picks",
    "dateLabel": "Apr 5, 2024",
    "publishedYear": 2024,
    "portraitUrl": "https://images.criterion.com/images/5869-5d58054366d39cd1942e4c2f3a40fa41/a74yE5LC6zTADaA8d3Fj0jXW6IK2Is_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/images/5869-5d58054366d39cd1942e4c2f3a40fa41/a74yE5LC6zTADaA8d3Fj0jXW6IK2Is_original.jpg",
    "introNote": "The father-daughter team behind the new film Wildcat talk about their love of Children of Paradise, the films of Wim Wenders, and the influence of Picnic at Hanging Rock and An Angel at My Table.",
    "officialListUrl": "https://www.criterion.com/shop/collection/647-maya-and-ethan-hawke-s-closet-picks",
    "picks": [
      {
        "filmId": "film-28891",
        "order": 1
      },
      {
        "filmId": "film-28560",
        "order": 2
      },
      {
        "filmId": "film-683",
        "order": 3
      },
      {
        "filmId": "film-712",
        "order": 4
      },
      {
        "filmId": "film-28827",
        "order": 5
      },
      {
        "filmId": "film-28711",
        "order": 6
      },
      {
        "filmId": "film-28404",
        "order": 7
      },
      {
        "filmId": "film-742",
        "order": 8
      },
      {
        "filmId": "film-28594",
        "order": 9
      },
      {
        "filmId": "film-213",
        "order": 10
      },
      {
        "filmId": "film-565",
        "order": 11
      },
      {
        "filmId": "film-795",
        "order": 12
      }
    ],
    "vimeoUrl": "https://vimeo.com/939690063"
  },
  {
    "id": "top10-214",
    "criterionId": 214,
    "listType": "top-10",
    "celebrityName": "Martin Scorsese",
    "celebrityNames": [
      "Martin Scorsese"
    ],
    "celebrityNameZh": "马丁·斯科塞斯",
    "role": "Director",
    "roleZh": "导演",
    "listTitle": "Martin Scorsese’s Top 10",
    "dateLabel": "Jan 29, 2014",
    "publishedYear": 2014,
    "portraitUrl": "https://images.criterion.com/explore_images/1072-bb0c2093c9b9103032bcca3be72014f5/RGieEvKfjpEJNQG0ScQ34tGG3psUut_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/explore_images/1072-bb0c2093c9b9103032bcca3be72014f5/RGieEvKfjpEJNQG0ScQ34tGG3psUut_original.jpg",
    "introNote": "Martin Scorsese is an Academy Award–winning filmmaker who has directed more than twenty features, including The Last Temptation of Christ, available from the Criterion Collection. He is the founder of the nonprofit Film Foundation and World Cinema Project, dedicated to preserving and presenting marginalized films from around the globe. A box set of World Cinema Project titles is available from Criterion.",
    "officialListUrl": "https://www.criterion.com/current/top-10-lists/214-martin-scorsese-s-top-10",
    "picks": [
      {
        "filmId": "film-2415",
        "order": 1,
        "rankLabel": "1",
        "quote": "In My Voyage to Italy, the documentary that we made about Italian cinema, we started with this picture. For me, it really was the beginning. I saw it for the first time on television with my grandparents, and their overwhelming reaction to what had happened to their homeland since they left at the turn of the century was just as present and vivid for me as the images and the characters. I was experiencing the power of cinema itself, in this case made far beyond Hollywood, under extremely tough conditions and with inferior equipment. And I was also seeing that cinema wasn’t just about the movie itself but the relationship between the movie and its audience. Fellini said that when Rossellini was filming the Po Valley sequence, he acted on pure instinct, inventing freely as he went along. The result—in that episode, and in the Sicilian and Neapolitan and Florentine episodes as well—is still startling: it’s like seeing reality itself unfolding before your eyes."
      },
      {
        "filmId": "film-233",
        "order": 2,
        "rankLabel": "2",
        "quote": "I’ve said and written so much about this picture over the years; for me it’s always been one of the very greatest ever made, and every time I go back to look at it—about once a year—it’s new: it reveals another side, another level, and it goes deeper. What is it that’s so special about The Red Shoes? Of course, it’s beautiful, one of the most beautiful Technicolor films ever made; it has such an extraordinary sense of magic—look again at the scene where Moira Shearer is walking up the steps to Anton Walbrook’s villa, especially in the new restoration: it seems like she’s floating on currents of sparkling light and air. And there’s no other picture that dramatizes and visualizes the overwhelming obsession of art, the way it can take over your life. But on a deeper level, in the movement and energy of the filmmaking itself, is a deep and abiding love of art, a belief in art as a genuinely transcendent state."
      },
      {
        "filmId": "film-679",
        "order": 3,
        "rankLabel": "3",
        "quote": "The years right after the war were a very special time in cinema, all around the world. Millions were slaughtered, entire cities were leveled, humanity’s faith in itself was shaken. The greatest filmmakers were moved to create meditations on existence, on the miracle of life itself. They didn’t look away from harshness and violence—quite the contrary. Rather, they dealt with them directly and then looked beyond, from a greater and more benign distance. I’m thinking of Rossellini’s The Flowers of St. Francis and Europa ’51, the great neorealist films by Visconti and De Sica, Mizoguchi’s Ugetsu and Sansho the Bailiff, Kurosawa’s Ikiru and Seven Samurai, Wyler’s The Best Years of Our Lives, Ford’s My Darling Clementine and Wagon Master, and this remarkable picture. This was Jean Renoir’s first picture after his American period, his first in color, and he used Rumer Godden’s autobiographical novel to create a film that is, really, about life, a film without a real story that is all about the rhythm of existence, the cycles of birth and death and regeneration, and the transitory beauty of the world."
      },
      {
        "filmId": "film-369",
        "order": 4,
        "rankLabel": "4",
        "quote": "Mizoguchi is one of the greatest masters who ever worked in the medium of film; he’s right up there with Renoir and Murnau and Ford, and after the war he made three pictures—The Life of Oharu, Ugetsu, and Sansho the Bailiff—that stand at the summit of cinema. All of his artistry is channeled into the most extraordinary simplicity. You’re face-to-face with something mysterious, tragically inevitable, and then, in the end, peacefully removed. I love all three of these pictures and many other Mizoguchi films as well (including Princess Yang Kwei-fei, The Story of the Last Chrysanthemums, and Miss Oyu, to name only a few), but Ugetsu has the most powerful effect on me. There are moments in the picture, famous ones, that I’ve seen again and again and that always take my breath away: the boat slowly materializing from out of the mist and coming toward us . . . Genjuro collapsing on the grass in ecstasy and being smothered by Lady Wakasa . . . the final crane up from the son making an offering at his mother’s grave to the fields beyond. Just to think of these moments now fills me with awe and wonder."
      },
      {
        "filmId": "film-342",
        "order": 5,
        "rankLabel": "5",
        "quote": "I saw Ashes and Diamonds for the first time in 1961. And even back then, during that period when we expected to be astonished at the movies, when things were happening all over the world, it shocked me. It had to do with the look, both immediate and haunted, like a nightmare that won’t stop unfolding; the sense of maddening insanity and absurdity, the tragedy of political infighting on the brink of peace and coming of age during wartime; and the beauty of the lead actor, Zbigniew Cybulski. The film has the power of a hallucination: I can close my eyes and certain images will flash back to me with the force they had when I saw them for the first time over fifty years ago. I’ve crossed paths with Andrzej Wajda a few times over the years, and I’ve always been in awe of his energy and his unflinching vision. I saw him again a couple of years ago, a little frailer but still as burning with energy as he’d been back in the ’90s, and he was preparing to make another film, now just completed, about Lech Walesa (the final installment of the trilogy that began with Man of Marble and Man of Iron). He’s a model to all filmmakers."
      },
      {
        "filmId": "film-209",
        "order": 6,
        "rankLabel": "6",
        "quote": "Here’s another film of which so much has been said and written over the years that you wind up thinking: There’s nothing left to say . . . But of course, that’s always a cop-out because it’s never true—there’s always more to say about a film, to see it again is to see it anew, to see it in 2014 as opposed to 1960 is a very different experience, and for some people it will literally be brand-new (to those people, I would say, simply: See it! Now!!). It’s difficult to think of a film that has a more powerful understanding of the way that people are bound to the world around them, by what they see and touch and taste and hear. I realize that L’avventura is supposed to be about characters who are “alienated” from their surroundings, but that word has been used so often to describe this film and Antonioni’s films in general that it more or less shuts down thought. In fact, I see it, more than ever, as a movie about people in spiritual distress: their spiritual signals are disrupted, which is why they see the world around them as hostile and unforgiving. Visually, sensually, thematically, dramatically, in every way, it’s one of the great works of cinema."
      },
      {
        "filmId": "film-687",
        "order": 7,
        "rankLabel": "7",
        "quote": "Francesco Rosi’s great historical and political mosaic is a dramatic inquiry into the circumstances around the assassination of the Sicilian bandit Salvatore Giuliano. On one level, it’s an extremely complex film: there’s no central protagonist (Giuliano himself is not a character but a figure around which the action pivots), and it shifts between time frames and points of view. But it’s also a picture made from the inside, from a profound and lasting love and understanding of Sicily and its people and the treachery and corruption they’ve had to endure. It’s a rigorous investigation (Rosi actually uncovered new facts about the case), but it’s never dry, it has blood flowing through its veins, and it’s shot in black and white that is absolutely electrifying (the cinematographer was Gianni Di Venanzo, who shot many of the greatest Italian pictures of the ’50s and ’60s, including Antonioni’s L’eclisse and Fellini’s 8½). And Salvatore Giuliano is, among many other things, a grand hymn to Sicily, the land of my family, and for that reason alone I cherish it."
      },
      {
        "filmId": "film-150",
        "order": 8,
        "rankLabel": "8",
        "quote": "What would Fellini do after La dolce vita? We all wondered. How would he top himself? Would he even want to top himself? Would he shift gears? Finally, he did something that no one could have anticipated at the time. 8½ has always been a touchstone for me, in so many ways—the freedom, the sense of invention, the underlying rigor and the deep core of longing, the bewitching, physical pull of the camera movements and the compositions (another great black-and-white film: every image gleams like a pearl—again, shot by Gianni Di Venanzo). But it also offers an uncanny portrait of being the artist of the moment, trying to tune out all the pressure and the criticism and the adulation and the requests and the advice, and find the space and the calm to simply listen to oneself. The picture has inspired many movies over the years (including Alex in Wonderland, Stardust Memories, and All That Jazz), and we’ve seen the dilemma of Guido, the hero played by Marcello Mastroianni, repeated many times over in reality—look at the life of Bob Dylan during the period we covered in No Direction Home, to take just one example. Like with The Red Shoes, I look at it again every year or so, and it’s always a different experience."
      },
      {
        "filmId": "film-239",
        "order": 9,
        "rankLabel": "9",
        "quote": "Over the years Contempt has grown increasingly, almost unbearably, moving to me. It’s a shattering portrait of a marriage going wrong, and it cuts very deep, especially during the lengthy and justifiably famous scene between Piccoli and Bardot in their apartment: even if you don’t know that Godard’s own marriage to Anna Karina was coming apart at the time, you can feel it in the action, the movement of the scenes, the interactions that stretch out so painfully but majestically, like a piece of tragic music. Contempt is also a lament for a kind of cinema that was disappearing at the time, embodied by Fritz Lang and the impossible adaptation of The Odyssey that he’s directing. And it is a profound cinematic encounter with eternity, in which both the lost marriage and the cinema seem to dissolve. It’s one of the most frightening great films ever made."
      },
      {
        "filmId": "film-790",
        "order": 10,
        "rankLabel": "10",
        "quote": "Like Contempt, The Leopard was initially overshadowed by the circumstances around it, namely, the casting of Burt Lancaster as the prince. Here in America, we saw the picture in a shortened and dubbed version (Lancaster was speaking English) that was a little unsatisfying: you could clearly see that the movie Visconti had intended wasn’t quite all there, and it was jarring to watch Lancaster speaking in his normal voice surrounded by Alain Delon and Claudia Cardinale and Paolo Stoppa dubbed into American English. When I got to see the whole thing, I was astonished by the picture and by Lancaster, who gives all of himself to the role and to the world of the film. Visconti had wanted Laurence Olivier, and he was initially very curt with Lancaster, but the actor won him over and they became lifelong friends. I could go on and on about The Leopard. It’s a film that has become more and more important to me as the years have gone by."
      }
    ]
  },
  {
    "id": "top10-115",
    "criterionId": 115,
    "listType": "top-10",
    "celebrityName": "Wes Anderson",
    "celebrityNames": [
      "Wes Anderson"
    ],
    "celebrityNameZh": "韦斯·安德森",
    "role": "Director",
    "roleZh": "导演",
    "listTitle": "Wes Anderson’s Top 10",
    "dateLabel": "Oct 6, 2010",
    "publishedYear": 2010,
    "portraitUrl": "https://images.criterion.com/explore_images/971-7c4c45c3fdeb5631e89f5bd69b34fd70/Dzc8TKpXR0nl2nAvmoZBjShpANSY3t_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/explore_images/971-7c4c45c3fdeb5631e89f5bd69b34fd70/Dzc8TKpXR0nl2nAvmoZBjShpANSY3t_original.jpg",
    "introNote": "In response to our invitation to contribute his list of favorite Criterion titles, director Wes Anderson wrote, “I thought my take on a top-ten list might be to simply quote myself from the brief fan letters I periodically write to the Criterion Collection team.” His selections were, unsurprisingly, delightful.",
    "officialListUrl": "https://www.criterion.com/current/top-10-lists/115-wes-anderson-s-top-10",
    "picks": [
      {
        "filmId": "film-571",
        "order": 1,
        "rankLabel": "1",
        "quote": "This interview with Louise de Vilmorin on the Earrings of Madame de . . . DVD is very funny. She is already mesmerizing and charming and unlike anybody you’ve ever met—and then she starts talking about the movie. She hated it, in fact? Max Ophuls made a perfect film."
      },
      {
        "filmId": "film-455",
        "order": 2,
        "rankLabel": "2",
        "quote": "We watched Au hasard Balthazar last night and loved it and also Donald Richie. You hate to see that poor donkey die. He takes a beating and presses on, and your heart goes out to him. Also, Mouchette is terrific, which we watched last week. It’s a rare option, of course, to be able to ask Jean-Luc Godard to cut your trailer."
      },
      {
        "filmId": "film-1428",
        "order": 3,
        "rankLabel": "3 (tie)"
      },
      {
        "filmId": "film-1430",
        "order": 4,
        "rankLabel": "3 (tie)"
      },
      {
        "filmId": "film-1431",
        "order": 5,
        "rankLabel": "3 (tie)",
        "quote": "We are deep into Shohei Imamura. I always loved Vengeance Is Mine, which was the only one I knew, on a double-disc Criterion laser. But now this box set gives me some perspective. Pigs and Battleships. The war didn’t exactly work wonders for the people of Tokyo or wherever that was."
      },
      {
        "filmId": "film-971",
        "order": 6,
        "rankLabel": "4",
        "quote": "This is a wonderful and very strange movie. I had never heard of it. The man who plays Louis cannot give a convincing line reading, even to the ears of someone who can’t speak French—and yet he is fascinating. I was in his corner from start to finish (which comes unexpectedly—I thought there had to be at least another hour and a half to go when “Fin” came up). Mainly, he just walks in and out of rooms and dresses and undresses. I want to watch it again! What does good acting actually mean? Who is this Tag Gallagher?"
      },
      {
        "filmId": "film-860",
        "order": 7,
        "rankLabel": "5",
        "quote": "I had never seen it before. It’s great, and the interview with John le Carré is touching—especially his assessment, or more like admission, at the end that Martin Ritt made “something like a classic.”"
      },
      {
        "filmId": "film-1426",
        "order": 8,
        "rankLabel": "6",
        "quote": "It’s not upbeat."
      },
      {
        "filmId": "film-591",
        "order": 9,
        "rankLabel": "7",
        "quote": "Classe tous risques is very good. I am a great fan of Claude Sautet, especially Un coeur en hiver. Who is our Lino Ventura?"
      },
      {
        "filmId": "film-2337",
        "order": 10,
        "rankLabel": "8",
        "quote": "I was introduced to Pialat in the first place by your À nos amours disc. You should do every one of his you can get your hands on."
      },
      {
        "filmId": "film-588",
        "order": 11,
        "rankLabel": "9",
        "quote": "What a great Mishima DVD—and the commentary track. Immediately started the movie again and watched it all the way through with Paul Schrader. This has always been one of my favorites of his, along with Blue Collar. And Donald Richie again!"
      },
      {
        "filmId": "film-1076",
        "order": 12,
        "rankLabel": "10",
        "quote": "Have just watched The Exterminating Angel for the first time since fuzzy VHS in University of Texas A/V library. He is my hero. Mike Nichols said in the newspaper he thinks of Buñuel every day, which I believe I do, too, or at least every other."
      }
    ]
  },
  {
    "id": "top10-191",
    "criterionId": 191,
    "listType": "top-10",
    "celebrityName": "Christopher Nolan",
    "celebrityNames": [
      "Christopher Nolan"
    ],
    "celebrityNameZh": "克里斯托弗·诺兰",
    "role": "Director",
    "roleZh": "导演",
    "listTitle": "Christopher Nolan’s Top 10",
    "dateLabel": "Jan 29, 2013",
    "publishedYear": 2013,
    "portraitUrl": "https://images.criterion.com/explore_images/1113-d18c21b7a8bc23dbefe70e1c11871eb4/bHU0aVwYe3JQ06T9WPAqQWN449XJ8d_original.jpg",
    "portraitFallbackS3Url": "https://s3.amazonaws.com/criterion-production/explore_images/1113-d18c21b7a8bc23dbefe70e1c11871eb4/bHU0aVwYe3JQ06T9WPAqQWN449XJ8d_original.jpg",
    "introNote": "Christopher Nolan is the director of Following, Memento, Insomnia, Batman Begins, The Prestige, The Dark Knight, Inception, and The Dark Knight Rises. (Nolan’s #10 slot was an appeal for Criterion to release Erich von Stroheim’s Greed (1924), leaving 9 official Criterion editions on this list.)",
    "officialListUrl": "https://www.criterion.com/current/top-10-lists/191-christopher-nolan-s-top-10",
    "picks": [
      {
        "filmId": "film-1285",
        "order": 1,
        "rankLabel": "1",
        "quote": "That Criterion has released this little-known Stephen Frears gem is a testament to the thoroughness of their search for obscure masterworks. Few films have gambled as much on a simple portrayal of the dynamics between desperate men . . ."
      },
      {
        "filmId": "film-27871",
        "order": 2,
        "rankLabel": "2",
        "quote": ". . . except perhaps this Sidney Lumet classic."
      },
      {
        "filmId": "film-27513",
        "order": 3,
        "rankLabel": "3",
        "quote": "What better than Malick’s extraordinary vision of war to demonstrate the technical potential of a carefully mastered Blu-ray? Projecting this disc comes close to the original print quality, and it’s hard to imagine a superior consumer format coming along anytime soon."
      },
      {
        "filmId": "film-721",
        "order": 4,
        "rankLabel": "4",
        "quote": "Lang at his most wicked and entertaining. Essential research for anyone attempting to write a supervillain."
      },
      {
        "filmId": "film-744",
        "order": 5,
        "rankLabel": "5",
        "quote": "Nic Roeg’s films are known for their structural innovation, but it’s great to be able to see them in a form that also shows off their photographic excellence."
      },
      {
        "filmId": "film-27512",
        "order": 6,
        "rankLabel": "6",
        "quote": "Few films have been able to capture David Bowie’s charisma, but Oshima’s wartime drama seems tailor-made for his talents. Tom Conti has rarely been such a sympathetic guide for the audience’s emotions."
      },
      {
        "filmId": "film-599",
        "order": 7,
        "rankLabel": "7",
        "quote": "An incredible document of man’s greatest endeavor."
      },
      {
        "filmId": "film-28034",
        "order": 8,
        "rankLabel": "8",
        "quote": "An incredible document of how man’s greatest endeavors have unsettling consequences. Art, not propaganda, emotional, not didactic; it doesn’t tell you what to think—it tells you what to think about."
      },
      {
        "filmId": "film-767",
        "order": 9,
        "rankLabel": "9",
        "quote": "No one could make much of a case for Welles’ abortive movie overall, but the heartbreaking glimpses of the great man’s genius preserved here are the most compelling argument for the value of Criterion’s dedication to cinema."
      }
    ]
  }
];

export const FEATURED_FILMS_BY_ID: Record<string, CriterionFilm> = {
  "film-28594": {
    "id": "film-28594",
    "criterionId": 28594,
    "kind": "film",
    "spineNumber": 697,
    "title": "Tess",
    "director": "Roman Polanski",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1,
        "srp": "$39.95"
      },
      {
        "format": "DVD",
        "discs": 2,
        "srp": "$29.95"
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/78d30fb14adaf900d4da698590d176cd/8yu0ykJTOrEfE9pT6hH7JWcl61pGGP_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/78d30fb14adaf900d4da698590d176cd/8yu0ykJTOrEfE9pT6hH7JWcl61pGGP_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/78d30fb14adaf900d4da698590d176cd/8yu0ykJTOrEfE9pT6hH7JWcl61pGGP_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/78d30fb14adaf900d4da698590d176cd/8yu0ykJTOrEfE9pT6hH7JWcl61pGGP_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28594-tess",
    "synopsis": "This multiple-Oscar-winning film by Roman Polanski is an exquisite, richly layered adaptation of Thomas Hardy’s Tess of the d’Urbervilles. A strong-willed peasant girl (Nastassja Kinski, in a gorgeous breakthrough) is sent by her father to the estate of some local aristocrats to capitalize on a rumor that their families are from the same line. This fateful visit commences an epic narrative of sex, class, betrayal, and revenge, which Polanski unfolds with deliberation and finesse. With its earthy visual textures, achieved by two world-class cinematographers—Geoffrey Unsworth (Cabaret) and Ghislain Cloquet (Au hasard Balthazar)—Tess is a work of great pastoral beauty as well as vivid storytelling.",
    "spineColor": "#3c4a38",
    "titleZh": "苔丝",
    "year": 1979,
    "country": "United Kingdom",
    "runtimeMinutes": 171,
    "colorMode": "Color",
    "aspectRatio": "2.35:1",
    "languages": [
      "English"
    ],
    "directorApproved": true,
    "spineAccentColor": "#c9a86a",
    "specialFeatures": [
      "“Ciné regards”: Roman Polanski on TESS, 1979",
      "Once Upon a Time . . . TESS",
      "From Novel to Screen",
      "Filming TESS",
      "TESS: The Experience"
    ]
  },
  "film-284": {
    "id": "film-284",
    "criterionId": 284,
    "kind": "film",
    "spineNumber": 217,
    "title": "Tokyo Story",
    "director": "Yasujiro Ozu",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1,
        "srp": "$39.95"
      },
      {
        "format": "DVD",
        "discs": 2,
        "srp": "$29.95"
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/1b44282b21475545ef56e2aea1b0b19f/LZF1cBQOkP5xsioO5gvLA3sqEk7g0y_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/1b44282b21475545ef56e2aea1b0b19f/LZF1cBQOkP5xsioO5gvLA3sqEk7g0y_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/1b44282b21475545ef56e2aea1b0b19f/LZF1cBQOkP5xsioO5gvLA3sqEk7g0y_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/1b44282b21475545ef56e2aea1b0b19f/LZF1cBQOkP5xsioO5gvLA3sqEk7g0y_large.jpg",
    "officialUrl": "https://www.criterion.com/films/284-tokyo-story",
    "synopsis": "A profoundly stirring evocation of elemental humanity and universal heartbreak, Tokyo Story is the crowning achievement of the unparalleled Yasujiro Ozu. The film, which follows an aging couple’s journey to visit their grown children in bustling postwar Tokyo, surveys the rich and complex world of family life with the director’s customary delicacy and incisive perspective on social mores. Featuring lovely performances from Ozu regulars Chishu Ryu and Setsuko Hara, Tokyo Story plumbs and deepens the director’s recurring theme of generational conflict, creating what is without question one of cinema’s mightiest masterpieces.",
    "spineColor": "#ebe5d8",
    "originalTitle": "Tokyo monogatari",
    "titleZh": "东京物语",
    "year": 1953,
    "country": "Japan",
    "runtimeMinutes": 137,
    "colorMode": "Black & White",
    "aspectRatio": "1.33:1",
    "languages": [
      "Japanese"
    ],
    "spineAccentColor": "#8c2c24",
    "specialFeatures": [
      "Commentary: David Desser",
      "Marlon James on TOKYO STORY",
      "Talking with Ozu",
      "Chishu Ryu and Shochiku’s Ofuna Studio"
    ]
  },
  "film-735": {
    "id": "film-735",
    "criterionId": 735,
    "kind": "film",
    "spineNumber": 190,
    "title": "Throne of Blood",
    "director": "Akira Kurosawa",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1,
        "srp": "$39.95"
      },
      {
        "format": "DVD",
        "discs": 1,
        "srp": "$29.95"
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/98b05e1d3fcf11d6017dc8f992628702/Ik644p20t9hnsvAgVJGckMGPIXVmBG_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/98b05e1d3fcf11d6017dc8f992628702/Ik644p20t9hnsvAgVJGckMGPIXVmBG_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/98b05e1d3fcf11d6017dc8f992628702/Ik644p20t9hnsvAgVJGckMGPIXVmBG_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/98b05e1d3fcf11d6017dc8f992628702/Ik644p20t9hnsvAgVJGckMGPIXVmBG_large.jpg",
    "officialUrl": "https://www.criterion.com/films/735-throne-of-blood",
    "synopsis": "A vivid, visceral Macbeth adaptation, Throne of Blood, directed by Akira Kurosawa, sets Shakespeare’s definitive tale of ambition and duplicity in a ghostly, fog-enshrouded landscape in feudal Japan. As a hardened warrior who rises savagely to power, Toshiro Mifune gives a remarkable, animalistic performance, as does Isuzu Yamada as his ruthless wife. Throne of Blood fuses classical Western tragedy with formal elements taken from Noh theater to create an unforgettable cinematic experience.",
    "spineColor": "#1a1d21",
    "originalTitle": "Kumonosu-jo",
    "titleZh": "蜘蛛巢城",
    "year": 1957,
    "country": "Japan",
    "runtimeMinutes": 109,
    "colorMode": "Black & White",
    "aspectRatio": "1.37:1",
    "languages": [
      "Japanese"
    ],
    "coverArtist": "Bill McMullen",
    "spineAccentColor": "#b82d25",
    "specialFeatures": [
      "Commentary: Michael Jeck",
      "Marlon James on THRONE OF BLOOD"
    ]
  },
  "film-344": {
    "id": "film-344",
    "criterionId": 344,
    "kind": "film",
    "spineNumber": 48,
    "title": "Black Orpheus",
    "director": "Marcel Camus",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/b99b48f71d6d9b495aa0d91363990d9c/pWLh4Xp87YCB9HRDdh7BrZDhZtyrWC_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/b99b48f71d6d9b495aa0d91363990d9c/pWLh4Xp87YCB9HRDdh7BrZDhZtyrWC_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/b99b48f71d6d9b495aa0d91363990d9c/pWLh4Xp87YCB9HRDdh7BrZDhZtyrWC_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/b99b48f71d6d9b495aa0d91363990d9c/pWLh4Xp87YCB9HRDdh7BrZDhZtyrWC_large.jpg",
    "officialUrl": "https://www.criterion.com/films/344-black-orpheus",
    "spineColor": "#1e4b3a",
    "titleZh": "黑人奥菲尔",
    "year": 1959,
    "country": "Brazil / France",
    "runtimeMinutes": 107,
    "colorMode": "Color",
    "synopsis": "Marcel Camus relocates the Greek myth of Orpheus and Eurydice to the vibrant hillside favelas of Rio de Janeiro during Carnival.",
    "originalTitle": "Orfeu Negro",
    "languages": [
      "Portuguese"
    ],
    "specialFeatures": [
      "Marcel Camus on BLACK ORPHEUS",
      "Marpessa Dawn on BLACK ORPHEUS",
      "Spike Lee on BLACK ORPHEUS",
      "Tessa Thompson on BLACK ORPHEUS",
      "Revisiting BLACK ORPHEUS",
      "BLACK ORPHEUS and That Bossa Nova Sound!",
      "À la Recherche d’ORFEU NEGRO"
    ]
  },
  "film-370": {
    "id": "film-370",
    "criterionId": 370,
    "kind": "film",
    "spineNumber": 36,
    "title": "The Wages of Fear",
    "director": "Henri-Georges Clouzot",
    "formats": [
      {
        "format": "4K UHD + Blu-ray",
        "discs": 2,
        "srp": "$49.95"
      },
      {
        "format": "Blu-ray",
        "discs": 1,
        "srp": "$39.95"
      },
      {
        "format": "DVD",
        "discs": 2,
        "srp": "$39.95"
      }
    ],
    "primaryFormat": "4K UHD + Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/b7658ce24f48a698ff2076d29c2b89a7/yP5oH2wWKcKmJbSxJNf9UVhELk6znE_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/b7658ce24f48a698ff2076d29c2b89a7/yP5oH2wWKcKmJbSxJNf9UVhELk6znE_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/b7658ce24f48a698ff2076d29c2b89a7/yP5oH2wWKcKmJbSxJNf9UVhELk6znE_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/b7658ce24f48a698ff2076d29c2b89a7/yP5oH2wWKcKmJbSxJNf9UVhELk6znE_large.jpg",
    "officialUrl": "https://www.criterion.com/films/370-the-wages-of-fear",
    "synopsis": "In a squalid South American oil town, four desperate men sign on for a suicide mission to drive trucks loaded with nitroglycerin over a treacherous mountain route. As they ferry their explosive cargo to a faraway oil fire, each bump and jolt tests their courage, their friendship, and their nerves. The result is one of the greatest thrillers ever committed to celluloid, a white-knuckle ride from France’s legendary master of suspense Henri-Georges Clouzot.",
    "spineColor": "#2a231c",
    "originalTitle": "Le salaire de la peur",
    "titleZh": "恐惧的代价",
    "year": 1953,
    "country": "France",
    "runtimeMinutes": 152,
    "colorMode": "Black & White",
    "aspectRatio": "1.37:1 (4K UHD and Blu-ray); 1.33:1 (DVD)",
    "languages": [
      "French",
      "Spanish",
      "English",
      "Italian",
      "German"
    ],
    "coverArtist": "Juan Esteban Rodríguez",
    "spineAccentColor": "#d97724",
    "specialFeatures": [
      "Alan Arkin on WAGES OF FEAR",
      "Michel Romanoff on THE WAGES OF FEAR",
      "Marc Godin on THE WAGES OF FEAR",
      "Yves Montand on THE WAGES OF FEAR",
      "Henri-Georges Clouzot: The Enlightened Tyrant",
      "THE WAGES OF FEAR: Censored",
      "THE WAGES OF FEAR: The Restoration",
      "Original Theatrical Trailer"
    ]
  },
  "film-565": {
    "id": "film-565",
    "criterionId": 565,
    "kind": "film",
    "spineNumber": 29,
    "title": "Picnic at Hanging Rock",
    "director": "Peter Weir",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/5579f18bb8774e54eaf15f9165f667fa/sasYypNL09rJkL5PuKgVY6aVMkUGUd_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/5579f18bb8774e54eaf15f9165f667fa/sasYypNL09rJkL5PuKgVY6aVMkUGUd_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/5579f18bb8774e54eaf15f9165f667fa/sasYypNL09rJkL5PuKgVY6aVMkUGUd_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/5579f18bb8774e54eaf15f9165f667fa/sasYypNL09rJkL5PuKgVY6aVMkUGUd_large.jpg",
    "officialUrl": "https://www.criterion.com/films/565-picnic-at-hanging-rock",
    "spineColor": "#d9cfc1",
    "titleZh": "悬崖上的野餐",
    "year": 1975,
    "country": "Australia",
    "runtimeMinutes": 107,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "On Valentine’s Day 1900, several schoolgirls and a teacher vanish without a trace during an outing to a volcanic rock formation in Victoria.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "In the Service of Horror—The Lyrical Cinematography of PICNIC AT HANGING ROCK",
      "Patton Oswalt on PICNIC AT HANGING ROCK",
      "Megan Abbott on PICNIC AT HANGING ROCK",
      "Peter Weir on PICNIC AT HANGING ROCK",
      "A Recollection . . . Hanging Rock 1900",
      "David Thomson on PICNIC AT HANGING ROCK",
      "Everything Begins and Ends",
      "Queersighted: Queer Fear"
    ]
  },
  "boxset-720": {
    "id": "boxset-720",
    "criterionId": 720,
    "kind": "eclipse",
    "spineNumber": null,
    "title": "Eclipse Series 21: Oshima’s Outlaw Sixties",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1797-318501db88ee1da4d45bdd9068dd99a8/8Twx2mnxI1L1ge7GVsY2J76hB2CXjL_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1797-318501db88ee1da4d45bdd9068dd99a8/8Twx2mnxI1L1ge7GVsY2J76hB2CXjL_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1797-318501db88ee1da4d45bdd9068dd99a8/8Twx2mnxI1L1ge7GVsY2J76hB2CXjL_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1797-318501db88ee1da4d45bdd9068dd99a8/8Twx2mnxI1L1ge7GVsY2J76hB2CXjL_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/720-eclipse-series-21-oshima-s-outlaw-sixties",
    "spineColor": "#232225",
    "titleZh": "日蚀系列21：大岛渚的叛逆六十年代",
    "year": "1965–1967",
    "country": "Japan",
    "colorMode": "Black & White",
    "synopsis": "Five fiercely provocative mid-1960s features by Nagisa Oshima capturing Japan’s postwar political turbulence and formal daring.",
    "includedFilms": [
      {
        "title": "Pleasures of the Flesh",
        "titleZh": "愉悦",
        "year": 1965,
        "director": "Nagisa Oshima"
      },
      {
        "title": "Violence at Noon",
        "titleZh": "白昼的恶魔",
        "year": 1966,
        "director": "Nagisa Oshima"
      },
      {
        "title": "Sing a Song of Sex",
        "titleZh": "日本春歌考",
        "year": 1967,
        "director": "Nagisa Oshima"
      },
      {
        "title": "Japanese Summer: Double Suicide",
        "titleZh": "强行殉情：日本之夏",
        "year": 1967,
        "director": "Nagisa Oshima"
      },
      {
        "title": "Three Resurrected Drunkards",
        "titleZh": "归来的醉汉",
        "year": 1968,
        "director": "Nagisa Oshima"
      }
    ]
  },
  "film-28034": {
    "id": "film-28034",
    "criterionId": 28034,
    "kind": "film",
    "spineNumber": 640,
    "title": "Koyaanisqatsi",
    "director": "Godfrey Reggio",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/55db5dadfec17b9daf2d35fe8dcd13b2/qtYa3xcULravgM4Bb1zGk3eqWOwT0q_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/55db5dadfec17b9daf2d35fe8dcd13b2/qtYa3xcULravgM4Bb1zGk3eqWOwT0q_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/55db5dadfec17b9daf2d35fe8dcd13b2/qtYa3xcULravgM4Bb1zGk3eqWOwT0q_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/55db5dadfec17b9daf2d35fe8dcd13b2/qtYa3xcULravgM4Bb1zGk3eqWOwT0q_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28034-koyaanisqatsi",
    "spineColor": "#1c2838",
    "titleZh": "失衡生活",
    "year": 1982,
    "country": "United States",
    "runtimeMinutes": 86,
    "colorMode": "Color",
    "synopsis": "Godfrey Reggio’s dialogue-free visual symphony pairs time-lapse landscapes and urban imagery with Philip Glass’s hypnotic score.",
    "languages": [
      "English"
    ]
  },
  "film-27534": {
    "id": "film-27534",
    "criterionId": 27534,
    "kind": "film",
    "spineNumber": 551,
    "title": "Cronos",
    "director": "Guillermo del Toro",
    "formats": [
      {
        "format": "4K UHD + Blu-ray",
        "discs": 2,
        "srp": "$49.95"
      },
      {
        "format": "Blu-ray",
        "discs": 1,
        "srp": "$39.95"
      },
      {
        "format": "DVD",
        "discs": 1,
        "srp": "$29.95"
      }
    ],
    "primaryFormat": "4K UHD + Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/1ffe45e43686d3721c6581fb46274e38/ukHJCi66IAuoAblqfoehiQ14ZGNhLu_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/1ffe45e43686d3721c6581fb46274e38/ukHJCi66IAuoAblqfoehiQ14ZGNhLu_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/1ffe45e43686d3721c6581fb46274e38/ukHJCi66IAuoAblqfoehiQ14ZGNhLu_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/1ffe45e43686d3721c6581fb46274e38/ukHJCi66IAuoAblqfoehiQ14ZGNhLu_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27534-cronos",
    "synopsis": "Guillermo del Toro made an auspicious and audacious feature debut with Cronos, a highly unorthodox tale about the seductiveness of the idea of immortality. Kindly antiques dealer Jesús Gris (Federico Luppi) happens upon an ancient golden device in the shape of a scarab, and soon finds himself the possessor and victim of its sinister, addictive powers, as well as the target of a mysterious American named Angel (a delightfully crude and deranged Ron Perlman). Featuring marvelous makeup effects and the haunting imagery for which del Toro has become world-renowned, Cronos is a dark, visually rich, and emotionally captivating fantasy.",
    "spineColor": "#59221f",
    "titleZh": "魔鬼银爪",
    "year": 1993,
    "country": "Mexico",
    "runtimeMinutes": 93,
    "colorMode": "Color",
    "aspectRatio": "1.85:1 (4K UHD), 1.78:1 (Blu-ray and DVD)",
    "languages": [
      "Spanish"
    ],
    "directorApproved": true,
    "coverArtist": "Mike Mignola",
    "spineAccentColor": "#d4a84f",
    "specialFeatures": [
      "Commentary: Arthur H. Gorson, Bertha Navarro, and Alejandro Springall",
      "Commentary: Guillermo del toro",
      "Welcome to Bleak House",
      "Guillermo del Toro on CRONOS",
      "Guillermo Navarro on CRONOS",
      "Ron Perlman on CRONOS",
      "Federico Luppi on CRONOS",
      "Geometria"
    ]
  },
  "film-28426": {
    "id": "film-28426",
    "criterionId": 28426,
    "kind": "film",
    "spineNumber": 658,
    "title": "Medium Cool",
    "director": "Haskell Wexler",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/b8d150ed20e90cb009b9cd92f6b838a2/OkOUDcVNqdlmsGnZOh3S4rYkZfKhfF_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/b8d150ed20e90cb009b9cd92f6b838a2/OkOUDcVNqdlmsGnZOh3S4rYkZfKhfF_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/b8d150ed20e90cb009b9cd92f6b838a2/OkOUDcVNqdlmsGnZOh3S4rYkZfKhfF_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/b8d150ed20e90cb009b9cd92f6b838a2/OkOUDcVNqdlmsGnZOh3S4rYkZfKhfF_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28426-medium-cool",
    "spineColor": "#2b303a",
    "titleZh": "冷酷媒体",
    "year": 1969,
    "country": "United States",
    "runtimeMinutes": 111,
    "colorMode": "Color",
    "synopsis": "Cinematographer Haskell Wexler blends fiction and documentary footage during the tumultuous 1968 Democratic National Convention in Chicago.",
    "languages": [
      "English"
    ]
  },
  "film-28051": {
    "id": "film-28051",
    "criterionId": 28051,
    "kind": "film",
    "spineNumber": 654,
    "title": "Repo Man",
    "director": "Alex Cox",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/f2b6e74b2e8b44ecd64a5e6e4aaad7b9/6znxAazAr8Eo6tzBKVovKhM4RcfKja_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/f2b6e74b2e8b44ecd64a5e6e4aaad7b9/6znxAazAr8Eo6tzBKVovKhM4RcfKja_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/f2b6e74b2e8b44ecd64a5e6e4aaad7b9/6znxAazAr8Eo6tzBKVovKhM4RcfKja_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/f2b6e74b2e8b44ecd64a5e6e4aaad7b9/6znxAazAr8Eo6tzBKVovKhM4RcfKja_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28051-repo-man",
    "spineColor": "#204457",
    "titleZh": "报信的人",
    "year": 1984,
    "country": "United States",
    "runtimeMinutes": 92,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "A disaffected Los Angeles punk joins a crew of car repossessors who stumble onto a mysterious Chevy Malibu with an otherworldly cargo.",
    "languages": [
      "English"
    ]
  },
  "film-233": {
    "id": "film-233",
    "criterionId": 233,
    "kind": "film",
    "spineNumber": 44,
    "title": "The Red Shoes",
    "director": "Michael Powell and Emeric Pressburger",
    "formats": [
      {
        "format": "4K UHD + Blu-ray",
        "discs": 2,
        "srp": "$49.95"
      },
      {
        "format": "Blu-ray",
        "discs": 1,
        "srp": "$39.95"
      },
      {
        "format": "DVD",
        "discs": 2,
        "srp": "$39.95"
      }
    ],
    "primaryFormat": "4K UHD + Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/daa1d614942bb086b7fa4d4e1eb8b0d0/aZoMem6iPcKUSkCDO0g26e1bKiwA8y_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/daa1d614942bb086b7fa4d4e1eb8b0d0/aZoMem6iPcKUSkCDO0g26e1bKiwA8y_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/daa1d614942bb086b7fa4d4e1eb8b0d0/aZoMem6iPcKUSkCDO0g26e1bKiwA8y_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/daa1d614942bb086b7fa4d4e1eb8b0d0/aZoMem6iPcKUSkCDO0g26e1bKiwA8y_large.jpg",
    "officialUrl": "https://www.criterion.com/films/233-the-red-shoes",
    "synopsis": "The Red Shoes, the singular fantasia from Michael Powell and Emeric Pressburger, is cinema’s quintessential backstage drama, as well as one of the most glorious Technicolor feasts ever concocted for the screen. Moira Shearer is a rising star ballerina torn between an idealistic composer and a ruthless impresario intent on perfection. Featuring outstanding performances, blazingly beautiful cinematography by Jack Cardiff, Oscar-winning sets and music, and an unforgettable, hallucinatory central dance sequence, this beloved classic, dazzlingly restored, stands as an enthralling tribute to the life of the artist.",
    "spineColor": "#9c1f24",
    "titleZh": "红菱艳",
    "year": 1948,
    "country": "United Kingdom",
    "runtimeMinutes": 133,
    "colorMode": "Color",
    "aspectRatio": "1.37:1",
    "languages": [
      "English",
      "French"
    ],
    "spineAccentColor": "#f4efe6",
    "specialFeatures": [
      "Commentary: Ian Christie, Marius Goring, Moira Shearer, Jack Cardiff, Brian Easdale, and Martin Scorsese.",
      "Novel Reading: Jeremy Irons",
      "Greta Gerwig on THE RED SHOES",
      "Brad Bird on THE RED SHOES",
      "THE RED SHOES: Restoration Demonstration",
      "Three Reasons: THE RED SHOES",
      "THE RED SHOES, the Novel"
    ]
  },
  "film-151": {
    "id": "film-151",
    "criterionId": 151,
    "kind": "film",
    "spineNumber": 5,
    "title": "The 400 Blows",
    "director": "François Truffaut",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/6419fdfbf3442b70b449e2780ae6ac04/Jli0DzbsLXV9c4V1sPirW4n2Lw5FR8_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/6419fdfbf3442b70b449e2780ae6ac04/Jli0DzbsLXV9c4V1sPirW4n2Lw5FR8_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/6419fdfbf3442b70b449e2780ae6ac04/Jli0DzbsLXV9c4V1sPirW4n2Lw5FR8_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/6419fdfbf3442b70b449e2780ae6ac04/Jli0DzbsLXV9c4V1sPirW4n2Lw5FR8_large.jpg",
    "officialUrl": "https://www.criterion.com/films/151-the-400-blows",
    "spineColor": "#2a3441",
    "originalTitle": "Les quatre cents coups",
    "titleZh": "四百击",
    "year": 1959,
    "country": "France",
    "runtimeMinutes": 99,
    "colorMode": "Black & White",
    "synopsis": "François Truffaut’s semi-autobiographical debut follows fourteen-year-old Antoine Doinel through misunderstandings at school, home, and the streets of Paris.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Commentary: Brian Stonehill",
      "Commentary: Robert Lachenay",
      "THE 400 BLOWS Edition Intro",
      "Mary Karr on THE 400 BLOWS",
      "THE 400 BLOWS Auditions",
      "THE 400 BLOWS at Cannes",
      "“Cinépanorama”: François Truffaut, 1960",
      "“Cinéastes de notre temps”: François Truffaut, 1965"
    ]
  },
  "film-603": {
    "id": "film-603",
    "criterionId": 603,
    "kind": "film",
    "spineNumber": 57,
    "title": "Charade",
    "director": "Stanley Donen",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/c040b59b426adb80fcd5189ffa0f568d/w1IGlhi8gIoKjviZ3X09Tlfv8B1d2r_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/c040b59b426adb80fcd5189ffa0f568d/w1IGlhi8gIoKjviZ3X09Tlfv8B1d2r_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/c040b59b426adb80fcd5189ffa0f568d/w1IGlhi8gIoKjviZ3X09Tlfv8B1d2r_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/c040b59b426adb80fcd5189ffa0f568d/w1IGlhi8gIoKjviZ3X09Tlfv8B1d2r_large.jpg",
    "officialUrl": "https://www.criterion.com/films/603-charade",
    "spineColor": "#b8362a",
    "titleZh": "谜中谜",
    "year": 1963,
    "country": "United States",
    "runtimeMinutes": 113,
    "colorMode": "Color",
    "synopsis": "Audrey Hepburn and Cary Grant star in Stanley Donen’s sleek Parisian suspense comedy about a widow pursued by dangerous men seeking a hidden fortune.",
    "languages": [
      "English"
    ]
  },
  "film-2104": {
    "id": "film-2104",
    "criterionId": 2104,
    "kind": "film",
    "spineNumber": 533,
    "title": "Crumb",
    "director": "Terry Zwigoff",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/27dd566d238f504813be2dfe941e3485/KUBCmsMdzcwngqIjbICbsqUSkdzdok_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/27dd566d238f504813be2dfe941e3485/KUBCmsMdzcwngqIjbICbsqUSkdzdok_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/27dd566d238f504813be2dfe941e3485/KUBCmsMdzcwngqIjbICbsqUSkdzdok_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/27dd566d238f504813be2dfe941e3485/KUBCmsMdzcwngqIjbICbsqUSkdzdok_large.jpg",
    "officialUrl": "https://www.criterion.com/films/2104-crumb",
    "spineColor": "#453226",
    "titleZh": "漫画奇才克鲁伯",
    "year": 1994,
    "country": "United States",
    "runtimeMinutes": 119,
    "colorMode": "Color",
    "synopsis": "Terry Zwigoff’s candid portrait of underground cartoonist Robert Crumb examines his uncompromising artistry and eccentric family.",
    "languages": [
      "English"
    ]
  },
  "film-27513": {
    "id": "film-27513",
    "criterionId": 27513,
    "kind": "film",
    "spineNumber": 536,
    "title": "The Thin Red Line",
    "director": "Terrence Malick",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/65456f80783b9fc82a4a296501ac8578/7at8dAs0I2wnVsvIf4COS4WsBTYqyW_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/65456f80783b9fc82a4a296501ac8578/7at8dAs0I2wnVsvIf4COS4WsBTYqyW_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/65456f80783b9fc82a4a296501ac8578/7at8dAs0I2wnVsvIf4COS4WsBTYqyW_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/65456f80783b9fc82a4a296501ac8578/7at8dAs0I2wnVsvIf4COS4WsBTYqyW_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27513-the-thin-red-line",
    "spineColor": "#293b2e",
    "titleZh": "细细的红线",
    "year": 1998,
    "country": "United States",
    "runtimeMinutes": 171,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Terrence Malick’s lyrical World War II meditation follows a rifle company during the Battle of Guadalcanal.",
    "languages": [
      "English"
    ]
  },
  "film-27521": {
    "id": "film-27521",
    "criterionId": 27521,
    "kind": "film",
    "spineNumber": 537,
    "title": "The Magician",
    "director": "Ingmar Bergman",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/727f4c05f133f7593907dea12c0263c8/pwXirphyQTlMatY7iBtZ9Mb0svCuzs_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/727f4c05f133f7593907dea12c0263c8/pwXirphyQTlMatY7iBtZ9Mb0svCuzs_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/727f4c05f133f7593907dea12c0263c8/pwXirphyQTlMatY7iBtZ9Mb0svCuzs_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/727f4c05f133f7593907dea12c0263c8/pwXirphyQTlMatY7iBtZ9Mb0svCuzs_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27521-the-magician",
    "spineColor": "#1e2028",
    "originalTitle": "Ansiktet",
    "titleZh": "魔术师",
    "year": 1958,
    "country": "Sweden",
    "runtimeMinutes": 100,
    "colorMode": "Black & White",
    "synopsis": "A nineteenth-century traveling mesmerist and his troupe are detained in Stockholm by skeptical officials who demand proof of his supernatural powers.",
    "languages": [
      "Swedish"
    ],
    "specialFeatures": [
      "Peter Cowie on THE MAGICIAN",
      "Ingmar Bergman on THE MAGICIAN",
      "Ingmar Bergman Audio Interview"
    ]
  },
  "film-404": {
    "id": "film-404",
    "criterionId": 404,
    "kind": "film",
    "spineNumber": 483,
    "title": "Repulsion",
    "director": "Roman Polanski",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/1b39c396ba762def47ab7cad9eb852db/eRi4xMVbfaGiT29LJEtE0sj2OxSE3K_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/1b39c396ba762def47ab7cad9eb852db/eRi4xMVbfaGiT29LJEtE0sj2OxSE3K_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/1b39c396ba762def47ab7cad9eb852db/eRi4xMVbfaGiT29LJEtE0sj2OxSE3K_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/1b39c396ba762def47ab7cad9eb852db/eRi4xMVbfaGiT29LJEtE0sj2OxSE3K_large.jpg",
    "officialUrl": "https://www.criterion.com/films/404-repulsion",
    "spineColor": "#25262b",
    "titleZh": "冷血惊魂",
    "year": 1965,
    "country": "United Kingdom",
    "runtimeMinutes": 105,
    "colorMode": "Black & White",
    "synopsis": "Catherine Deneuve plays a shy Belgian manicurist left alone in her sister’s London apartment as claustrophobia and paranoia spiral into terror.",
    "languages": [
      "English"
    ]
  },
  "film-27522": {
    "id": "film-27522",
    "criterionId": 27522,
    "kind": "film",
    "spineNumber": 538,
    "title": "Paths of Glory",
    "director": "Stanley Kubrick",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/4da269635a13e714b4021c37b5757fc9/N9wFOGE7IhMyxv0TF5tvzn9bXA6hJ1_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/4da269635a13e714b4021c37b5757fc9/N9wFOGE7IhMyxv0TF5tvzn9bXA6hJ1_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/4da269635a13e714b4021c37b5757fc9/N9wFOGE7IhMyxv0TF5tvzn9bXA6hJ1_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/4da269635a13e714b4021c37b5757fc9/N9wFOGE7IhMyxv0TF5tvzn9bXA6hJ1_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27522-paths-of-glory",
    "spineColor": "#32302d",
    "titleZh": "光荣之路",
    "year": 1957,
    "country": "United States",
    "runtimeMinutes": 88,
    "colorMode": "Black & White",
    "synopsis": "Stanley Kubrick’s blistering World War I antiwar drama centers on a French colonel defending three soldiers falsely court-martialed for cowardice.",
    "languages": [
      "English"
    ]
  },
  "boxset-334": {
    "id": "boxset-334",
    "criterionId": 334,
    "kind": "boxset",
    "spineNumber": 176,
    "title": "The Killers",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1859-5a1d456ec7733e9205b555242f30548d/QydMAqke3toeG4h4BOBYwNcOHf6z3W_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1859-5a1d456ec7733e9205b555242f30548d/QydMAqke3toeG4h4BOBYwNcOHf6z3W_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1859-5a1d456ec7733e9205b555242f30548d/QydMAqke3toeG4h4BOBYwNcOHf6z3W_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1859-5a1d456ec7733e9205b555242f30548d/QydMAqke3toeG4h4BOBYwNcOHf6z3W_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/334-the-killers",
    "spineColor": "#241f22",
    "titleZh": "杀人者套装",
    "year": "1946–1964",
    "country": "United States",
    "colorMode": "Color / B&W",
    "synopsis": "Two distinct adaptations of Ernest Hemingway’s hard-boiled story—Robert Siodmak’s 1946 noir classic and Don Siegel’s stark 1964 thriller.",
    "includedFilms": [
      {
        "title": "The Killers",
        "titleZh": "杀人者",
        "year": 1946,
        "director": "Robert Siodmak"
      },
      {
        "title": "The Killers",
        "titleZh": "杀人者",
        "year": 1964,
        "director": "Don Siegel"
      }
    ]
  },
  "boxset-558": {
    "id": "boxset-558",
    "criterionId": 558,
    "kind": "boxset",
    "spineNumber": 250,
    "title": "John Cassavetes: Five Films",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1872-a1193fec634c922ab53d68f8c156ee20/En2M1rQdo8KTHEDM6IF3wCzKIDV7GU_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1872-a1193fec634c922ab53d68f8c156ee20/En2M1rQdo8KTHEDM6IF3wCzKIDV7GU_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1872-a1193fec634c922ab53d68f8c156ee20/En2M1rQdo8KTHEDM6IF3wCzKIDV7GU_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1872-a1193fec634c922ab53d68f8c156ee20/En2M1rQdo8KTHEDM6IF3wCzKIDV7GU_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/558-john-cassavetes-five-films",
    "spineColor": "#2c2420",
    "titleZh": "约翰·卡萨维茨五部曲",
    "year": "1959–1977",
    "country": "United States",
    "colorMode": "Color / B&W",
    "synopsis": "Five pioneering landmarks of American independent cinema by John Cassavetes: Shadows, Faces, A Woman Under the Influence, The Killing of a Chinese Bookie, and Opening Night.",
    "includedFilms": [
      {
        "title": "Shadows",
        "titleZh": "影子",
        "year": 1959,
        "director": "John Cassavetes"
      },
      {
        "title": "Faces",
        "titleZh": "面孔",
        "year": 1968,
        "director": "John Cassavetes"
      },
      {
        "title": "A Woman Under the Influence",
        "titleZh": "受影响的女人",
        "year": 1974,
        "director": "John Cassavetes"
      },
      {
        "title": "The Killing of a Chinese Bookie",
        "titleZh": "暗杀中国赌徒事件",
        "year": 1976,
        "director": "John Cassavetes"
      },
      {
        "title": "Opening Night",
        "titleZh": "首演之夜",
        "year": 1977,
        "director": "John Cassavetes"
      },
      {
        "title": "A Constant Forge",
        "titleZh": "永恒的熔炉",
        "year": 2000,
        "director": "Charles Kiselyak",
        "note": "Documentary"
      }
    ]
  },
  "film-599": {
    "id": "film-599",
    "criterionId": 599,
    "kind": "film",
    "spineNumber": 54,
    "title": "For All Mankind",
    "director": "Al Reinert",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/2cd11b647f297986e294195d0408931a/46767NrgtUHKjHk8vWxCEqvFc542hy_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/2cd11b647f297986e294195d0408931a/46767NrgtUHKjHk8vWxCEqvFc542hy_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/2cd11b647f297986e294195d0408931a/46767NrgtUHKjHk8vWxCEqvFc542hy_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/2cd11b647f297986e294195d0408931a/46767NrgtUHKjHk8vWxCEqvFc542hy_large.jpg",
    "officialUrl": "https://www.criterion.com/films/599-for-all-mankind",
    "spineColor": "#131c2e",
    "titleZh": "为了全人类",
    "year": 1989,
    "country": "United States",
    "runtimeMinutes": 80,
    "colorMode": "Color",
    "synopsis": "Al Reinert weaves restored NASA archival footage from the Apollo lunar missions into a single breathtaking voyage scored by Brian Eno.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Al Reinert and Eugene Cernan",
      "Jonathan Turell on FOR ALL MANKIND",
      "An Accidental Gift: The Making of FOR ALL MANKIND",
      "On Camera",
      "Alan Bean on FOR ALL MANKIND",
      "Paintings from the Moon",
      "FOR ALL MANKIND: 3, 2, 1 . . . Blast Off!",
      "FOR ALL MANKIND with Identifications"
    ]
  },
  "film-767": {
    "id": "film-767",
    "criterionId": 767,
    "kind": "film",
    "spineNumber": 322,
    "title": "The Complete Mr. Arkadin",
    "director": "Orson Welles",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/a6ecf6ce388664b85c728537cf920661/6kz63rtLVW85LWGxlBQptAJLbOfcws_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/a6ecf6ce388664b85c728537cf920661/6kz63rtLVW85LWGxlBQptAJLbOfcws_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/a6ecf6ce388664b85c728537cf920661/6kz63rtLVW85LWGxlBQptAJLbOfcws_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/a6ecf6ce388664b85c728537cf920661/6kz63rtLVW85LWGxlBQptAJLbOfcws_large.jpg",
    "officialUrl": "https://www.criterion.com/films/767-the-complete-mr-arkadin",
    "spineColor": "#2b2520",
    "titleZh": "阿卡丁先生全本",
    "year": 1955,
    "country": "France / Spain / Switzerland",
    "runtimeMinutes": 99,
    "colorMode": "Black & White",
    "synopsis": "Orson Welles’s labyrinthine baroque thriller follows a smuggler hired by an enigmatic billionaire to investigate the magnate’s own forgotten past."
  },
  "film-721": {
    "id": "film-721",
    "criterionId": 721,
    "kind": "film",
    "spineNumber": 231,
    "title": "The Testament of Dr. Mabuse",
    "director": "Fritz Lang",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/54c721d65e42f080484dba5bb409daf0/j2sPOa4CCiMyJefg5DNy4uJraAbCCe_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/54c721d65e42f080484dba5bb409daf0/j2sPOa4CCiMyJefg5DNy4uJraAbCCe_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/54c721d65e42f080484dba5bb409daf0/j2sPOa4CCiMyJefg5DNy4uJraAbCCe_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/54c721d65e42f080484dba5bb409daf0/j2sPOa4CCiMyJefg5DNy4uJraAbCCe_large.jpg",
    "officialUrl": "https://www.criterion.com/films/721-the-testament-of-dr-mabuse",
    "spineColor": "#23252c",
    "originalTitle": "Das Testament des Dr. Mabuse",
    "titleZh": "马布斯博士的遗嘱",
    "year": 1933,
    "country": "Germany",
    "runtimeMinutes": 122,
    "colorMode": "Black & White",
    "synopsis": "Fritz Lang’s gripping crime thriller follows Inspector Lohmann as a wave of terror radiates from the asylum cell of criminal mastermind Dr. Mabuse.",
    "languages": [
      "German"
    ],
    "specialFeatures": [
      "Commentary: David Kalat",
      "For Example Fritz Lang",
      "Mabuse in Mind",
      "Michael Farin on THE TESTAMENT OF DR. MABUSE",
      "The Three Faces of Dr. Mabuse",
      "Fritz Lang on Anti-Nazi Filmmaking"
    ]
  },
  "boxset-1145": {
    "id": "boxset-1145",
    "criterionId": 1145,
    "kind": "boxset",
    "spineNumber": 782,
    "title": "The Apu Trilogy",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/2043-f4da3d5006f2a970282f17be8c294db3/bDrfYcPsmq9yU7aO2Z9xg2HUGie1lG_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/2043-f4da3d5006f2a970282f17be8c294db3/bDrfYcPsmq9yU7aO2Z9xg2HUGie1lG_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/2043-f4da3d5006f2a970282f17be8c294db3/bDrfYcPsmq9yU7aO2Z9xg2HUGie1lG_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/2043-f4da3d5006f2a970282f17be8c294db3/bDrfYcPsmq9yU7aO2Z9xg2HUGie1lG_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/1145-the-apu-trilogy",
    "spineColor": "#3e2f24",
    "titleZh": "阿普三部曲",
    "year": "1955–1959",
    "country": "India",
    "colorMode": "Black & White",
    "synopsis": "Satyajit Ray’s luminous coming-of-age trilogy—Pather Panchali, Aparajito, and Apur Sansar—chronicling a young Bengali man’s journey from childhood to fatherhood.",
    "includedFilms": [
      {
        "title": "Pather Panchali",
        "titleZh": "大地之歌",
        "year": 1955,
        "director": "Satyajit Ray"
      },
      {
        "title": "Aparajito",
        "titleZh": "大河之歌",
        "year": 1956,
        "director": "Satyajit Ray"
      },
      {
        "title": "Apur Sansar",
        "titleZh": "大树之歌",
        "year": 1959,
        "director": "Satyajit Ray"
      }
    ]
  },
  "film-30616": {
    "id": "film-30616",
    "criterionId": 30616,
    "kind": "film",
    "spineNumber": 1030,
    "title": "Scorsese Shorts",
    "director": "Martin Scorsese",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/f88e619547e1036d2b7595feb1688281/38xYUK39YImmWPoyi8XjcukL09hDwU_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/f88e619547e1036d2b7595feb1688281/38xYUK39YImmWPoyi8XjcukL09hDwU_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/f88e619547e1036d2b7595feb1688281/38xYUK39YImmWPoyi8XjcukL09hDwU_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/f88e619547e1036d2b7595feb1688281/38xYUK39YImmWPoyi8XjcukL09hDwU_large.jpg",
    "officialUrl": "https://www.criterion.com/films/30616-scorsese-shorts",
    "spineColor": "#4c2224",
    "titleZh": "斯科塞斯短片集",
    "year": "1963–1978",
    "country": "United States",
    "runtimeMinutes": 141,
    "colorMode": "Color / B&W",
    "synopsis": "Five formative early short films and documentaries by Martin Scorsese, including Italianamerican and American Boy.",
    "languages": [
      "English"
    ]
  },
  "boxset-3506": {
    "id": "boxset-3506",
    "criterionId": 3506,
    "kind": "boxset",
    "spineNumber": 1044,
    "title": "Martin Scorsese’s World Cinema Project No. 3",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1961-3b7b159a9ae3d500459e38e69c96a917/9P9MeXzolFQyY5OhK2XcwZ02e0Y0ZC_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1961-3b7b159a9ae3d500459e38e69c96a917/9P9MeXzolFQyY5OhK2XcwZ02e0Y0ZC_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1961-3b7b159a9ae3d500459e38e69c96a917/9P9MeXzolFQyY5OhK2XcwZ02e0Y0ZC_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1961-3b7b159a9ae3d500459e38e69c96a917/9P9MeXzolFQyY5OhK2XcwZ02e0Y0ZC_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/3506-martin-scorsese-s-world-cinema-project-no-3",
    "spineColor": "#1f323d",
    "titleZh": "马丁·斯科塞斯世界电影计划第3辑",
    "year": "1954–2000",
    "country": "International",
    "colorMode": "Color / B&W",
    "synopsis": "Six newly restored international masterpieces championed by The Film Foundation’s World Cinema Project.",
    "includedFilms": [
      {
        "title": "Dos monjes",
        "titleZh": "两个修士",
        "year": 1934,
        "director": "Juan Bustillo Oro",
        "note": "Mexico"
      },
      {
        "title": "After the Curfew",
        "titleZh": "宵禁之后",
        "year": 1954,
        "director": "Usmar Ismail",
        "note": "Indonesia"
      },
      {
        "title": "Lucía",
        "titleZh": "露西亚",
        "year": 1968,
        "director": "Humberto Solás",
        "note": "Cuba"
      },
      {
        "title": "Soleil Ô",
        "titleZh": "啊，太阳",
        "year": 1970,
        "director": "Med Hondo",
        "note": "Mauritania"
      },
      {
        "title": "Downpour",
        "titleZh": "倾盆大雨",
        "year": 1972,
        "director": "Bahram Beyzaie",
        "note": "Iran"
      },
      {
        "title": "Pixote",
        "titleZh": "街头小霸王",
        "year": 1980,
        "director": "Héctor Babenco",
        "note": "Brazil"
      }
    ]
  },
  "film-33245": {
    "id": "film-33245",
    "criterionId": 33245,
    "kind": "film",
    "spineNumber": 1160,
    "title": "Malcolm X",
    "director": "Spike Lee",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/ca85ecb577805f4fadc08fd3da4b63c7/Wqg5GzMifNY4it5vtWI92trdtpqW8I_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/ca85ecb577805f4fadc08fd3da4b63c7/Wqg5GzMifNY4it5vtWI92trdtpqW8I_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/ca85ecb577805f4fadc08fd3da4b63c7/Wqg5GzMifNY4it5vtWI92trdtpqW8I_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/ca85ecb577805f4fadc08fd3da4b63c7/Wqg5GzMifNY4it5vtWI92trdtpqW8I_large.jpg",
    "officialUrl": "https://www.criterion.com/films/33245-malcolm-x",
    "spineColor": "#1d1d20",
    "titleZh": "马尔科姆·X",
    "year": 1992,
    "country": "United States",
    "runtimeMinutes": 202,
    "colorMode": "Color",
    "synopsis": "Spike Lee’s sweeping biographical epic stars Denzel Washington in a towering portrayal of the transformative civil rights leader.",
    "languages": [
      "English"
    ]
  },
  "film-31590": {
    "id": "film-31590",
    "criterionId": 31590,
    "kind": "film",
    "spineNumber": 1152,
    "title": "Lost Highway",
    "director": "David Lynch",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/a406cf1876f68e821e1242b31b72c5de/STItnM0YCOhRjkbk50fCGHlj4gjjci_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/a406cf1876f68e821e1242b31b72c5de/STItnM0YCOhRjkbk50fCGHlj4gjjci_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/a406cf1876f68e821e1242b31b72c5de/STItnM0YCOhRjkbk50fCGHlj4gjjci_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/a406cf1876f68e821e1242b31b72c5de/STItnM0YCOhRjkbk50fCGHlj4gjjci_large.jpg",
    "officialUrl": "https://www.criterion.com/films/31590-lost-highway",
    "spineColor": "#181a22",
    "titleZh": "妖夜慌踪",
    "year": 1997,
    "country": "United States / France",
    "runtimeMinutes": 134,
    "colorMode": "Color",
    "synopsis": "David Lynch’s nocturnal neo-noir fractures identity and time when a Los Angeles saxophonist receives eerie videotapes of his own home.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "PRETTY AS A PICTURE: THE ART OF DAVID LYNCH Outtakes",
      "Next Door to Dark",
      "The Making of LOST HIGHWAY",
      "David Lynch on LOST HIGHWAY"
    ]
  },
  "boxset-934": {
    "id": "boxset-934",
    "criterionId": 934,
    "kind": "boxset",
    "spineNumber": 639,
    "title": "The Qatsi Trilogy",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1837-6d63f856dbe4a02bd6c8e0fb5705faf0/WElxowomsGYQjFojxmDr1GWbnfPgXq_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1837-6d63f856dbe4a02bd6c8e0fb5705faf0/WElxowomsGYQjFojxmDr1GWbnfPgXq_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1837-6d63f856dbe4a02bd6c8e0fb5705faf0/WElxowomsGYQjFojxmDr1GWbnfPgXq_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1837-6d63f856dbe4a02bd6c8e0fb5705faf0/WElxowomsGYQjFojxmDr1GWbnfPgXq_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/934-the-qatsi-trilogy",
    "spineColor": "#1b2c3b",
    "titleZh": "失衡三部曲",
    "year": "1982–2002",
    "country": "United States",
    "colorMode": "Color",
    "synopsis": "Godfrey Reggio’s monumental non-narrative trilogy—Koyaanisqatsi, Powaqqatsi, and Naqoyqatsi—with scores by Philip Glass.",
    "includedFilms": [
      {
        "title": "Koyaanisqatsi",
        "titleZh": "失衡生活",
        "year": 1982,
        "director": "Godfrey Reggio"
      },
      {
        "title": "Powaqqatsi",
        "titleZh": "变形生活",
        "year": 1988,
        "director": "Godfrey Reggio"
      },
      {
        "title": "Naqoyqatsi",
        "titleZh": "战争生活",
        "year": 2002,
        "director": "Godfrey Reggio"
      }
    ]
  },
  "film-28835": {
    "id": "film-28835",
    "criterionId": 28835,
    "kind": "film",
    "spineNumber": 812,
    "title": "The Player",
    "director": "Robert Altman",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/0766da8ab2f5ffe38ca8fd231325b8f5/kAANocS3Pmyr9DXkivKYnVP0FH1Yjm_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/0766da8ab2f5ffe38ca8fd231325b8f5/kAANocS3Pmyr9DXkivKYnVP0FH1Yjm_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/0766da8ab2f5ffe38ca8fd231325b8f5/kAANocS3Pmyr9DXkivKYnVP0FH1Yjm_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/0766da8ab2f5ffe38ca8fd231325b8f5/kAANocS3Pmyr9DXkivKYnVP0FH1Yjm_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28835-the-player",
    "spineColor": "#3d262b",
    "titleZh": "大玩家",
    "year": 1992,
    "country": "United States",
    "runtimeMinutes": 124,
    "colorMode": "Color",
    "synopsis": "Robert Altman’s razor-sharp Hollywood satire follows a ruthless studio executive haunted by anonymous postcards from a rejected screenwriter.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Robert Altman, Michael Tolkin, and Jean Lépine",
      "Spotlight on Robert Altman",
      "Planned Improvisation",
      "Robert Altman on THE PLAYER",
      "THE PLAYER Cannes Press Conference",
      "Genre Play in THE PLAYER",
      "Robert Altman’s Players",
      "THE PLAYER Five Deleted Scenes"
    ]
  },
  "film-28820": {
    "id": "film-28820",
    "criterionId": 28820,
    "kind": "film",
    "spineNumber": 839,
    "title": "Boyhood",
    "director": "Richard Linklater",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/982571dae8ebca5af9f1a1d2757b90fa/uOXeswAxDn2Ua5It0skccwApkGd9B6_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/982571dae8ebca5af9f1a1d2757b90fa/uOXeswAxDn2Ua5It0skccwApkGd9B6_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/982571dae8ebca5af9f1a1d2757b90fa/uOXeswAxDn2Ua5It0skccwApkGd9B6_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/982571dae8ebca5af9f1a1d2757b90fa/uOXeswAxDn2Ua5It0skccwApkGd9B6_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28820-boyhood",
    "spineColor": "#2f4a5c",
    "titleZh": "少年时代",
    "year": 2014,
    "country": "United States",
    "runtimeMinutes": 165,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Filmed over twelve years with the same cast, Richard Linklater’s intimate drama traces a Texas boy’s passage from childhood to college.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Richard Linklater, Cathleen Sutherland, Sandra Adair, Vince Palmo Jr., Rodney Becker, Kari Perkins, Beth Sepko-Lindsey, Marco Perella, Libby Villari, and Andrew Villarreal",
      "Twelve Years",
      "Richard Linklater, Patricia Arquette and Ellar Coltrane on BOYHOOD",
      "Ethan Hawke and Ellar Coltrane on BOYHOOD",
      "Time of Your Life",
      "Cast and Crew Read “BOYHOOD: Twelve Years on Film”"
    ]
  },
  "film-31627": {
    "id": "film-31627",
    "criterionId": 31627,
    "kind": "film",
    "spineNumber": 1187,
    "title": "One False Move",
    "director": "Carl Franklin",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/75a9b8b128605162d43330df5990b342/OPLyndSj0DecsROUGa3c274TpL0dow_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/75a9b8b128605162d43330df5990b342/OPLyndSj0DecsROUGa3c274TpL0dow_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/75a9b8b128605162d43330df5990b342/OPLyndSj0DecsROUGa3c274TpL0dow_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/75a9b8b128605162d43330df5990b342/OPLyndSj0DecsROUGa3c274TpL0dow_large.jpg",
    "officialUrl": "https://www.criterion.com/films/31627-one-false-move",
    "spineColor": "#4a2c22",
    "titleZh": "一步之差",
    "year": 1992,
    "country": "United States",
    "runtimeMinutes": 105,
    "colorMode": "Color",
    "synopsis": "Three fugitives fleeing a Los Angeles robbery head for a small Arkansas town where an ambitious local sheriff awaits their arrival.",
    "languages": [
      "English"
    ]
  },
  "film-28685": {
    "id": "film-28685",
    "criterionId": 28685,
    "kind": "film",
    "spineNumber": 765,
    "title": "The Black Stallion",
    "director": "Carroll Ballard",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/f7bec3e6786018d661936d975b64e1b1/H74UdarqxqNyFJZFdDG3KOTE05Vcve_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/f7bec3e6786018d661936d975b64e1b1/H74UdarqxqNyFJZFdDG3KOTE05Vcve_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/f7bec3e6786018d661936d975b64e1b1/H74UdarqxqNyFJZFdDG3KOTE05Vcve_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/f7bec3e6786018d661936d975b64e1b1/H74UdarqxqNyFJZFdDG3KOTE05Vcve_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28685-the-black-stallion",
    "spineColor": "#28221e",
    "titleZh": "黑神驹",
    "year": 1979,
    "country": "United States",
    "runtimeMinutes": 118,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Shipwrecked on a deserted island, a young boy forms a wordless bond with a wild Arabian stallion in Carroll Ballard’s visually rapturous classic.",
    "languages": [
      "English"
    ]
  },
  "film-32250": {
    "id": "film-32250",
    "criterionId": 32250,
    "kind": "film",
    "spineNumber": 1104,
    "title": "Citizen Kane",
    "director": "Orson Welles",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/5e58f4effd7ec074436c3cefccc76e6f/Yp6qC4kg4JLjjqcNdK8RAVM8eK2qnR_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/5e58f4effd7ec074436c3cefccc76e6f/Yp6qC4kg4JLjjqcNdK8RAVM8eK2qnR_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/5e58f4effd7ec074436c3cefccc76e6f/Yp6qC4kg4JLjjqcNdK8RAVM8eK2qnR_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/5e58f4effd7ec074436c3cefccc76e6f/Yp6qC4kg4JLjjqcNdK8RAVM8eK2qnR_large.jpg",
    "officialUrl": "https://www.criterion.com/films/32250-citizen-kane",
    "spineColor": "#1d1e22",
    "titleZh": "公民凯恩",
    "year": 1941,
    "country": "United States",
    "runtimeMinutes": 119,
    "colorMode": "Black & White",
    "synopsis": "Orson Welles’s revolutionary debut investigates the rise and solitary downfall of media magnate Charles Foster Kane through the enigma of his final word.",
    "languages": [
      "English"
    ]
  },
  "film-664": {
    "id": "film-664",
    "criterionId": 664,
    "kind": "film",
    "spineNumber": 123,
    "title": "Grey Gardens",
    "director": "David Maysles, Albert Maysles, Ellen Hovde, and Muffie Meyer",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/965817a276fd019b8332f2b4f2bce811/N7zIcrxGOZS992boXjTyy5hJqmh8fd_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/965817a276fd019b8332f2b4f2bce811/N7zIcrxGOZS992boXjTyy5hJqmh8fd_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/965817a276fd019b8332f2b4f2bce811/N7zIcrxGOZS992boXjTyy5hJqmh8fd_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/965817a276fd019b8332f2b4f2bce811/N7zIcrxGOZS992boXjTyy5hJqmh8fd_large.jpg",
    "officialUrl": "https://www.criterion.com/films/664-grey-gardens",
    "spineColor": "#354534",
    "titleZh": "灰色花园",
    "year": 1975,
    "country": "United States",
    "runtimeMinutes": 95,
    "colorMode": "Color",
    "synopsis": "An unforgettable direct-cinema portrait of Edith Bouvier Beale and her daughter Little Edie living amid faded grandeur in an East Hampton mansion.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Albert Maysles, Ellen Hovde, Muffie Meyer, and Susan Froemke",
      "GREY GARDENS Turns 50",
      "GREY GARDENS: The Perfect Outfit for Today",
      "Muffie Meyer and Susan Froemke Interview",
      "Little Edie on GREY GARDENS",
      "John Bartlett on GREY GARDENS",
      "Todd Oldham on GREY GARDENS",
      "Michael Cunningham on GREY GARDENS"
    ]
  },
  "film-246": {
    "id": "film-246",
    "criterionId": 246,
    "kind": "film",
    "spineNumber": 144,
    "title": "Loves of a Blonde",
    "director": "Miloš Forman",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/0d9221dc6c6888f70ff2138706dc7bc2/DgNDc3SgTe80p7vTi0Huc6tr7BPNWp_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/0d9221dc6c6888f70ff2138706dc7bc2/DgNDc3SgTe80p7vTi0Huc6tr7BPNWp_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/0d9221dc6c6888f70ff2138706dc7bc2/DgNDc3SgTe80p7vTi0Huc6tr7BPNWp_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/0d9221dc6c6888f70ff2138706dc7bc2/DgNDc3SgTe80p7vTi0Huc6tr7BPNWp_large.jpg",
    "officialUrl": "https://www.criterion.com/films/246-loves-of-a-blonde",
    "spineColor": "#3a3531",
    "originalTitle": "Lásky jedné plavovlásky",
    "titleZh": "金发女郎之恋",
    "year": 1965,
    "country": "Czechoslovakia",
    "runtimeMinutes": 82,
    "colorMode": "Black & White",
    "synopsis": "Miloš Forman’s bittersweet Czech New Wave comedy follows a young factory worker who travels to Prague in pursuit of a jazz pianist.",
    "languages": [
      "Czech"
    ],
    "specialFeatures": [
      "Miloš Forman on LOVES OF A BLONDE",
      "LOVES OF A BLONDE Deleted Scene"
    ]
  },
  "film-28561": {
    "id": "film-28561",
    "criterionId": 28561,
    "kind": "film",
    "spineNumber": 724,
    "title": "All That Jazz",
    "director": "Bob Fosse",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/8ee8b30fd8b04c0925a571a6aa83551b/AMKYaHIhWGuRsN3wZvDOZojSyG2ZaD_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/8ee8b30fd8b04c0925a571a6aa83551b/AMKYaHIhWGuRsN3wZvDOZojSyG2ZaD_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/8ee8b30fd8b04c0925a571a6aa83551b/AMKYaHIhWGuRsN3wZvDOZojSyG2ZaD_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/8ee8b30fd8b04c0925a571a6aa83551b/AMKYaHIhWGuRsN3wZvDOZojSyG2ZaD_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28561-all-that-jazz",
    "spineColor": "#1d1b24",
    "titleZh": "爵士春秋",
    "year": 1979,
    "country": "United States",
    "runtimeMinutes": 123,
    "colorMode": "Color",
    "synopsis": "Bob Fosse’s dazzling, self-excoriating musical fantasy chronicles the creative mania and mortality of perfectionist choreographer Joe Gideon.",
    "languages": [
      "English"
    ]
  },
  "film-27953": {
    "id": "film-27953",
    "criterionId": 27953,
    "kind": "film",
    "spineNumber": 740,
    "title": "The Bitter Tears of Petra von Kant",
    "director": "Rainer Werner Fassbinder",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/4e79a1eff1b5b8650d9aa0a87f12b219/LAa9Dc6FFaSoBp08XqpUl1VNMbGHJy_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/4e79a1eff1b5b8650d9aa0a87f12b219/LAa9Dc6FFaSoBp08XqpUl1VNMbGHJy_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/4e79a1eff1b5b8650d9aa0a87f12b219/LAa9Dc6FFaSoBp08XqpUl1VNMbGHJy_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/4e79a1eff1b5b8650d9aa0a87f12b219/LAa9Dc6FFaSoBp08XqpUl1VNMbGHJy_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27953-the-bitter-tears-of-petra-von-kant",
    "spineColor": "#4c2233",
    "originalTitle": "Die bitteren Tränen der Petra von Kant",
    "titleZh": "柏蒂娜的苦泪",
    "year": 1972,
    "country": "West Germany",
    "runtimeMinutes": 124,
    "colorMode": "Color",
    "synopsis": "Set entirely inside a fashion designer’s opulent apartment, Rainer Werner Fassbinder’s chamber melodrama dissects desire, power, and obsession.",
    "languages": [
      "German"
    ],
    "specialFeatures": [
      "Outsiders",
      "Michael Ballhaus on THE BITTER TEARS OF PETRA VON KANT, 2014",
      "Jane Shattuc on THE BITTER TEARS OF PETRA VON KANT",
      "Role Play: Women on Fassbinder"
    ]
  },
  "film-29647": {
    "id": "film-29647",
    "criterionId": 29647,
    "kind": "film",
    "spineNumber": 1018,
    "title": "Paris Is Burning",
    "director": "Jennie Livingston",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/db018ea632f4576c8eb5e168bbf244a0/LSoJP2f4HIWyY4pBAuk8lnOO82jBCv_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/db018ea632f4576c8eb5e168bbf244a0/LSoJP2f4HIWyY4pBAuk8lnOO82jBCv_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/db018ea632f4576c8eb5e168bbf244a0/LSoJP2f4HIWyY4pBAuk8lnOO82jBCv_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/db018ea632f4576c8eb5e168bbf244a0/LSoJP2f4HIWyY4pBAuk8lnOO82jBCv_large.jpg",
    "officialUrl": "https://www.criterion.com/films/29647-paris-is-burning",
    "spineColor": "#5c2538",
    "titleZh": "巴黎在燃烧",
    "year": 1990,
    "country": "United States",
    "runtimeMinutes": 78,
    "colorMode": "Color",
    "synopsis": "Jennie Livingston’s vital documentary celebrates the artistry, resilience, and joy of late-1980s New York City ballroom culture.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Jennie Livingston, Willi Ninja, Freddie Pendavis, and Jonathan Oppenheim",
      "Discussing PARIS IS BURNING",
      "Jenni Olson on PARIS IS BURNING",
      "Gisele Xtravaganza on PARIS IS BURNING",
      "PARIS IS BURNING on “The Joan Rivers Show”",
      "PARIS IS BURNING Fundraising Trailer",
      "PARIS IS BURNING Trailer"
    ]
  },
  "film-28704": {
    "id": "film-28704",
    "criterionId": 28704,
    "kind": "film",
    "spineNumber": 929,
    "title": "Female Trouble",
    "director": "John Waters",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/158358e5a3c887eb8da3f2fd7c88ca32/M2SseBDqHqhbAX1r730ezWGJFjcTxE_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/158358e5a3c887eb8da3f2fd7c88ca32/M2SseBDqHqhbAX1r730ezWGJFjcTxE_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/158358e5a3c887eb8da3f2fd7c88ca32/M2SseBDqHqhbAX1r730ezWGJFjcTxE_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/158358e5a3c887eb8da3f2fd7c88ca32/M2SseBDqHqhbAX1r730ezWGJFjcTxE_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28704-female-trouble",
    "spineColor": "#6e2246",
    "titleZh": "女性的烦恼",
    "year": 1974,
    "country": "United States",
    "runtimeMinutes": 97,
    "colorMode": "Color",
    "synopsis": "Divine stars as Dawn Davenport in John Waters’s outrageously subversive Baltimore satire of fame, crime, and glamour.",
    "languages": [
      "English"
    ]
  },
  "film-28708": {
    "id": "film-28708",
    "criterionId": 28708,
    "kind": "film",
    "spineNumber": 987,
    "title": "Klute",
    "director": "Alan J. Pakula",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/fa74322fad15c1fbfb3fb03b7a822462/gV7HvfrGzCSC4UYAY74gsbMhNsJWCd_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/fa74322fad15c1fbfb3fb03b7a822462/gV7HvfrGzCSC4UYAY74gsbMhNsJWCd_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/fa74322fad15c1fbfb3fb03b7a822462/gV7HvfrGzCSC4UYAY74gsbMhNsJWCd_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/fa74322fad15c1fbfb3fb03b7a822462/gV7HvfrGzCSC4UYAY74gsbMhNsJWCd_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28708-klute",
    "spineColor": "#2b2a2f",
    "titleZh": "柳巷芳草",
    "year": 1971,
    "country": "United States",
    "runtimeMinutes": 114,
    "colorMode": "Color",
    "synopsis": "Jane Fonda and Donald Sutherland anchor Alan J. Pakula’s shadowy New York thriller about a missing executive and a fiercely guarded call girl.",
    "languages": [
      "English"
    ]
  },
  "film-29336": {
    "id": "film-29336",
    "criterionId": 29336,
    "kind": "film",
    "spineNumber": 920,
    "title": "The Virgin Suicides",
    "director": "Sofia Coppola",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/7d8952a7769fb4b0cd20d09b109f2c2a/rIl2lyPRobqqYXVt3x3eF9XarFoc1J_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/7d8952a7769fb4b0cd20d09b109f2c2a/rIl2lyPRobqqYXVt3x3eF9XarFoc1J_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/7d8952a7769fb4b0cd20d09b109f2c2a/rIl2lyPRobqqYXVt3x3eF9XarFoc1J_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/7d8952a7769fb4b0cd20d09b109f2c2a/rIl2lyPRobqqYXVt3x3eF9XarFoc1J_large.jpg",
    "officialUrl": "https://www.criterion.com/films/29336-the-virgin-suicides",
    "spineColor": "#46374b",
    "titleZh": "处女之死",
    "year": 1999,
    "country": "United States",
    "runtimeMinutes": 97,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Sofia Coppola’s dreamy, elegiac debut evokes suburban 1970s Michigan through the neighborhood boys’ haunting memories of the five Lisbon sisters.",
    "languages": [
      "English"
    ]
  },
  "film-29632": {
    "id": "film-29632",
    "criterionId": 29632,
    "kind": "film",
    "spineNumber": 1185,
    "title": "After Hours",
    "director": "Martin Scorsese",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/d87e529c809fa3fdd8b0281c91f29f5c/wu4QYyVmW5o4hNg01DOGW7IPl08nKK_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/d87e529c809fa3fdd8b0281c91f29f5c/wu4QYyVmW5o4hNg01DOGW7IPl08nKK_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/d87e529c809fa3fdd8b0281c91f29f5c/wu4QYyVmW5o4hNg01DOGW7IPl08nKK_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/d87e529c809fa3fdd8b0281c91f29f5c/wu4QYyVmW5o4hNg01DOGW7IPl08nKK_large.jpg",
    "officialUrl": "https://www.criterion.com/films/29632-after-hours",
    "spineColor": "#1f2438",
    "titleZh": "下班后",
    "year": 1985,
    "country": "United States",
    "runtimeMinutes": 97,
    "colorMode": "Color",
    "synopsis": "A word processor’s late-night trip to SoHo turns into a surreal Kafkaesque odyssey through downtown Manhattan in Martin Scorsese’s dark comedy.",
    "languages": [
      "English"
    ]
  },
  "film-27638": {
    "id": "film-27638",
    "criterionId": 27638,
    "kind": "film",
    "spineNumber": 614,
    "title": "Summer with Monika",
    "director": "Ingmar Bergman",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/06ca64e64f53a32a330eb79247c5dd6b/hpbmGuJ0K6p12f6Y2bcZSk0BaKAUs1_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/06ca64e64f53a32a330eb79247c5dd6b/hpbmGuJ0K6p12f6Y2bcZSk0BaKAUs1_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/06ca64e64f53a32a330eb79247c5dd6b/hpbmGuJ0K6p12f6Y2bcZSk0BaKAUs1_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/06ca64e64f53a32a330eb79247c5dd6b/hpbmGuJ0K6p12f6Y2bcZSk0BaKAUs1_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27638-summer-with-monika",
    "spineColor": "#243542",
    "originalTitle": "Sommaren med Monika",
    "titleZh": "不良少女莫妮卡",
    "year": 1953,
    "country": "Sweden",
    "runtimeMinutes": 96,
    "colorMode": "Black & White",
    "synopsis": "Harriet Andersson gives an electrifying performance as a restless young woman who flees Stockholm for an idyllic archipelago summer.",
    "languages": [
      "Swedish"
    ],
    "specialFeatures": [
      "Ingmar Bergman on SUMMER WITH MONIKA",
      "Peter Cowie and Harriet Andersson on SUMMER WITH MONIKA",
      "Images from the Playground",
      "Monika: Kroger Babb’s Bad Girl"
    ]
  },
  "film-28600": {
    "id": "film-28600",
    "criterionId": 28600,
    "kind": "film",
    "spineNumber": 801,
    "title": "I Knew Her Well",
    "director": "Antonio Pietrangeli",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/62e398f79d4f817613884e489db8046d/IE5uw8MoxPs6597htd7IqOPG2PjoLw_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/62e398f79d4f817613884e489db8046d/IE5uw8MoxPs6597htd7IqOPG2PjoLw_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/62e398f79d4f817613884e489db8046d/IE5uw8MoxPs6597htd7IqOPG2PjoLw_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/62e398f79d4f817613884e489db8046d/IE5uw8MoxPs6597htd7IqOPG2PjoLw_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28600-i-knew-her-well",
    "spineColor": "#2d3238",
    "originalTitle": "Io la conoscevo bene",
    "titleZh": "我非常了解她",
    "year": 1965,
    "country": "Italy",
    "runtimeMinutes": 115,
    "colorMode": "Black & White",
    "synopsis": "Stefania Sandrelli shines in Antonio Pietrangeli’s poignant portrait of a young country woman chasing stardom in 1960s Rome.",
    "languages": [
      "Italian"
    ],
    "specialFeatures": [
      "Stefania Sandrelli on I KNEW HER WELL",
      "Luca Barattoni on Antonio Pietrangeli",
      "Stefania Sandrelli’s I KNEW HER WELL Audition"
    ]
  },
  "film-27949": {
    "id": "film-27949",
    "criterionId": 27949,
    "kind": "film",
    "spineNumber": 593,
    "title": "Belle de jour",
    "director": "Luis Buñuel",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/ea08b0b7f8f9cd31e39a14bfa36e95a8/2emaq5HhNTvZEejNqAL74jOsL3W9B2_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/ea08b0b7f8f9cd31e39a14bfa36e95a8/2emaq5HhNTvZEejNqAL74jOsL3W9B2_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/ea08b0b7f8f9cd31e39a14bfa36e95a8/2emaq5HhNTvZEejNqAL74jOsL3W9B2_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/ea08b0b7f8f9cd31e39a14bfa36e95a8/2emaq5HhNTvZEejNqAL74jOsL3W9B2_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27949-belle-de-jour",
    "spineColor": "#6b2b2b",
    "titleZh": "白日美人",
    "year": 1967,
    "country": "France / Italy",
    "runtimeMinutes": 100,
    "colorMode": "Color",
    "synopsis": "Catherine Deneuve stars as a coolly enigmatic Parisian housewife exploring secret afternoon fantasies in Luis Buñuel’s surrealist triumph.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Commentary: Michael Wood",
      "BELLE DE JOUR Edition Intro",
      "Edgar Wright on BELLE DE JOUR",
      "That Obscure Source of Desire",
      "Jean-Claude Carrière on BELLE DE JOUR",
      "“Cinéma:” BELLE DE JOUR",
      "BELLE DE JOUR U.S. Rerelease Trailer"
    ]
  },
  "film-34685": {
    "id": "film-34685",
    "criterionId": 34685,
    "kind": "film",
    "spineNumber": 1278,
    "title": "Flow",
    "director": "Gints Zilbalodis",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/58af11c9e0933492c227a0f6bc42fcb5/Kknn0rzbae43wtmBwvemdtega0BMS7_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/58af11c9e0933492c227a0f6bc42fcb5/Kknn0rzbae43wtmBwvemdtega0BMS7_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/58af11c9e0933492c227a0f6bc42fcb5/Kknn0rzbae43wtmBwvemdtega0BMS7_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/58af11c9e0933492c227a0f6bc42fcb5/Kknn0rzbae43wtmBwvemdtega0BMS7_large.jpg",
    "officialUrl": "https://www.criterion.com/films/34685-flow",
    "spineColor": "#1d3d4a",
    "titleZh": "猫猫的奇幻漂流",
    "year": 2024,
    "country": "Latvia / France / Belgium",
    "runtimeMinutes": 85,
    "colorMode": "Color",
    "synopsis": "In a flooded world devoid of humans, a solitary black cat learns to share a drifting sailboat with an unlikely band of animals.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Gints Zilbalodis"
    ]
  },
  "film-34102": {
    "id": "film-34102",
    "criterionId": 34102,
    "kind": "film",
    "spineNumber": null,
    "title": "Ryuichi Sakamoto | Opus",
    "director": "Neo Sora",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/3b64526e0e3c6f39a814fd926fe61d97/6fX66iQGUqtIYScyJkSknGz1IX17AR_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/3b64526e0e3c6f39a814fd926fe61d97/6fX66iQGUqtIYScyJkSknGz1IX17AR_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/3b64526e0e3c6f39a814fd926fe61d97/6fX66iQGUqtIYScyJkSknGz1IX17AR_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/3b64526e0e3c6f39a814fd926fe61d97/6fX66iQGUqtIYScyJkSknGz1IX17AR_large.jpg",
    "officialUrl": "https://www.criterion.com/films/34102-ryuichi-sakamoto-opus",
    "spineColor": "#1b1c1f",
    "titleZh": "坂本龙一：杰作",
    "year": 2023,
    "country": "Japan",
    "runtimeMinutes": 103,
    "colorMode": "Black & White",
    "synopsis": "Neo Sora captures composer Ryuichi Sakamoto in a luminous monochrome solo piano concert spanning his storied career.",
    "originalTitle": "Ryuichi Sakamoto: Opus",
    "languages": [
      "English"
    ]
  },
  "boxset-7581": {
    "id": "boxset-7581",
    "criterionId": 7581,
    "kind": "boxset",
    "spineNumber": 1233,
    "title": "Gregg Araki’s Teen Apocalypse Trilogy",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/2062-3dec234579713afc97637fac6435f122/FTh01r10Eke6ESEc9Qln3Yisc386RY_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/2062-3dec234579713afc97637fac6435f122/FTh01r10Eke6ESEc9Qln3Yisc386RY_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/2062-3dec234579713afc97637fac6435f122/FTh01r10Eke6ESEc9Qln3Yisc386RY_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/2062-3dec234579713afc97637fac6435f122/FTh01r10Eke6ESEc9Qln3Yisc386RY_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/7581-gregg-araki-s-teen-apocalypse-trilogy",
    "spineColor": "#5e1f40",
    "titleZh": "格雷格·阿拉基青少年启示录三部曲",
    "year": "1993–1997",
    "country": "United States",
    "colorMode": "Color",
    "synopsis": "Gregg Araki’s neon-drenched queer indie trilogy—Totally F***ed Up, The Doom Generation, and Nowhere—newly restored.",
    "includedFilms": [
      {
        "title": "Totally F***ed Up",
        "titleZh": "玩尽杀绝",
        "year": 1993,
        "director": "Gregg Araki"
      },
      {
        "title": "The Doom Generation",
        "titleZh": "末日世代",
        "year": 1995,
        "director": "Gregg Araki"
      },
      {
        "title": "Nowhere",
        "titleZh": "玩转堕落街",
        "year": 1997,
        "director": "Gregg Araki"
      }
    ]
  },
  "film-28986": {
    "id": "film-28986",
    "criterionId": 28986,
    "kind": "film",
    "spineNumber": 974,
    "title": "The Heiress",
    "director": "William Wyler",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/cfd2f1ff16cf137afa82f1ca3a69396a/9sz3vbRXkTqk8NwSzvyuOZpuDaZ60k_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/cfd2f1ff16cf137afa82f1ca3a69396a/9sz3vbRXkTqk8NwSzvyuOZpuDaZ60k_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/cfd2f1ff16cf137afa82f1ca3a69396a/9sz3vbRXkTqk8NwSzvyuOZpuDaZ60k_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/cfd2f1ff16cf137afa82f1ca3a69396a/9sz3vbRXkTqk8NwSzvyuOZpuDaZ60k_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28986-the-heiress",
    "spineColor": "#3b2c2a",
    "titleZh": "千金小姐",
    "year": 1949,
    "country": "United States",
    "runtimeMinutes": 115,
    "colorMode": "Black & White",
    "synopsis": "Olivia de Havilland stars as a sheltered nineteenth-century heiress torn between her stern father and a dashing fortune hunter.",
    "languages": [
      "English"
    ]
  },
  "film-28836": {
    "id": "film-28836",
    "criterionId": 28836,
    "kind": "film",
    "spineNumber": 975,
    "title": "Funny Games",
    "director": "Michael Haneke",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/8a4b858980d60c264542454bf6c78fa6/4Wm5jDl9lBWMJo3UB6gBpNNQxfACdv_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/8a4b858980d60c264542454bf6c78fa6/4Wm5jDl9lBWMJo3UB6gBpNNQxfACdv_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/8a4b858980d60c264542454bf6c78fa6/4Wm5jDl9lBWMJo3UB6gBpNNQxfACdv_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/8a4b858980d60c264542454bf6c78fa6/4Wm5jDl9lBWMJo3UB6gBpNNQxfACdv_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28836-funny-games",
    "spineColor": "#272729",
    "titleZh": "趣味游戏",
    "year": 1997,
    "country": "Austria",
    "runtimeMinutes": 108,
    "colorMode": "Color",
    "synopsis": "Michael Haneke’s chilling, self-reflexive thriller traps a vacationing family in a confrontation with two polite young intruders.",
    "languages": [
      "German"
    ],
    "specialFeatures": [
      "Michael Haneke on FUNNY GAMES",
      "Arno Frisch on FUNNY GAMES",
      "Alexander Horwath on FUNNY GAMES",
      "FUNNY GAMES Cannes Press Conference, 1997"
    ]
  },
  "film-30464": {
    "id": "film-30464",
    "criterionId": 30464,
    "kind": "film",
    "spineNumber": 1075,
    "title": "Fast Times at Ridgemont High",
    "director": "Amy Heckerling",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/8bba704d358082f7e25633b78baeb7a0/XxjrMW14EDgDh2vu94ODDzkiLx0D2j_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/8bba704d358082f7e25633b78baeb7a0/XxjrMW14EDgDh2vu94ODDzkiLx0D2j_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/8bba704d358082f7e25633b78baeb7a0/XxjrMW14EDgDh2vu94ODDzkiLx0D2j_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/8bba704d358082f7e25633b78baeb7a0/XxjrMW14EDgDh2vu94ODDzkiLx0D2j_large.jpg",
    "officialUrl": "https://www.criterion.com/films/30464-fast-times-at-ridgemont-high",
    "spineColor": "#7a2c2f",
    "titleZh": "开放的美国学府",
    "year": 1982,
    "country": "United States",
    "runtimeMinutes": 90,
    "colorMode": "Color",
    "synopsis": "Amy Heckerling and Cameron Crowe’s exuberant Southern California high school ensemble launched a generation of iconic performances.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Amy Heckerling and Cameron Crowe"
    ]
  },
  "film-30526": {
    "id": "film-30526",
    "criterionId": 30526,
    "kind": "film",
    "spineNumber": 1246,
    "title": "The Grifters",
    "director": "Stephen Frears",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/98d23b07e96adbf6f748f1e4e577fdb9/JyXM6Fr4RhKJ0CyRQ7sNDvPGTVhAhu_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/98d23b07e96adbf6f748f1e4e577fdb9/JyXM6Fr4RhKJ0CyRQ7sNDvPGTVhAhu_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/98d23b07e96adbf6f748f1e4e577fdb9/JyXM6Fr4RhKJ0CyRQ7sNDvPGTVhAhu_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/98d23b07e96adbf6f748f1e4e577fdb9/JyXM6Fr4RhKJ0CyRQ7sNDvPGTVhAhu_large.jpg",
    "officialUrl": "https://www.criterion.com/films/30526-the-grifters",
    "spineColor": "#3e2226",
    "titleZh": "致命赌局",
    "year": 1990,
    "country": "United States",
    "runtimeMinutes": 110,
    "colorMode": "Color",
    "synopsis": "Anjelica Huston, John Cusack, and Annette Bening play three ruthless con artists locked in a dangerous triangle of loyalty and deceit.",
    "languages": [
      "English"
    ]
  },
  "film-632": {
    "id": "film-632",
    "criterionId": 632,
    "kind": "film",
    "spineNumber": 93,
    "title": "Black Narcissus",
    "director": "Michael Powell and Emeric Pressburger",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/c2a614703cc6b07a7b3446e218bf4f06/1GGBmkMqFTNQpPngTALkhW66O6cKMi_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/c2a614703cc6b07a7b3446e218bf4f06/1GGBmkMqFTNQpPngTALkhW66O6cKMi_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/c2a614703cc6b07a7b3446e218bf4f06/1GGBmkMqFTNQpPngTALkhW66O6cKMi_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/c2a614703cc6b07a7b3446e218bf4f06/1GGBmkMqFTNQpPngTALkhW66O6cKMi_large.jpg",
    "officialUrl": "https://www.criterion.com/films/632-black-narcissus",
    "spineColor": "#253e4a",
    "titleZh": "黑水仙",
    "year": 1947,
    "country": "United Kingdom",
    "runtimeMinutes": 101,
    "colorMode": "Color",
    "synopsis": "Anglican nuns attempt to establish a school and hospital in a windswept Himalayan palace in Powell and Pressburger’s ravishing Technicolor masterpiece.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Michael Powell and Martin Scorsese",
      "Edgar Wright on BLACK NARCISSUS",
      "Bertrand Tavernier on BLACK NARCISSUS",
      "The Audacious Adventurer",
      "DP Jack Cardiff on BLACK NARCISSUS",
      "Color Motifs in BLACK NARCISSUS"
    ]
  },
  "film-27603": {
    "id": "film-27603",
    "criterionId": 27603,
    "kind": "film",
    "spineNumber": 563,
    "title": "Something Wild",
    "director": "Jonathan Demme",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/551d38d5be19928f8d8a78cae9d7426e/1QV3ndVd3mzMfgpFWt5s0B8u5zN5U0_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/551d38d5be19928f8d8a78cae9d7426e/1QV3ndVd3mzMfgpFWt5s0B8u5zN5U0_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/551d38d5be19928f8d8a78cae9d7426e/1QV3ndVd3mzMfgpFWt5s0B8u5zN5U0_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/551d38d5be19928f8d8a78cae9d7426e/1QV3ndVd3mzMfgpFWt5s0B8u5zN5U0_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27603-something-wild",
    "spineColor": "#782b3a",
    "titleZh": "散弹露露",
    "year": 1986,
    "country": "United States",
    "runtimeMinutes": 114,
    "colorMode": "Color",
    "synopsis": "A buttoned-up Manhattan banker’s spontaneous road trip with a free-spirited stranger takes an unexpectedly perilous turn.",
    "languages": [
      "English"
    ]
  },
  "film-28547": {
    "id": "film-28547",
    "criterionId": 28547,
    "kind": "film",
    "spineNumber": 711,
    "title": "A Hard Day’s Night",
    "director": "Richard Lester",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/bc5769c1a5d0c2822cb9ac84d12b82ab/dpplYgR6SzfCci4k6xvTWNk7wUqmon_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/bc5769c1a5d0c2822cb9ac84d12b82ab/dpplYgR6SzfCci4k6xvTWNk7wUqmon_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/bc5769c1a5d0c2822cb9ac84d12b82ab/dpplYgR6SzfCci4k6xvTWNk7wUqmon_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/bc5769c1a5d0c2822cb9ac84d12b82ab/dpplYgR6SzfCci4k6xvTWNk7wUqmon_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28547-a-hard-day-s-night",
    "spineColor": "#222429",
    "titleZh": "一夜狂欢",
    "year": 1964,
    "country": "United Kingdom",
    "runtimeMinutes": 87,
    "colorMode": "Black & White",
    "synopsis": "Richard Lester’s kinetic mock-documentary captures the Beatles at the height of Beatlemania with infectious wit and cinema-vérité energy.",
    "originalTitle": "A Hard Day's Night",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: John Junkin, David Janson, Jeremy Lloyd, Gilbert Taylor, Denis O’Dell, Barrie Melrose, Pamela Tomling, and Roy Benson",
      "In Their Own Voices",
      "Things They Said Today",
      "The Running Jumping & Standing Still Film",
      "Picturewise",
      "Anatomy of a Style",
      "The Beatles: The Road to A HARD DAY’S NIGHT",
      "Adam Gopnik on A HARD DAY’S NIGHT"
    ]
  },
  "boxset-7974": {
    "id": "boxset-7974",
    "criterionId": 7974,
    "kind": "boxset",
    "spineNumber": 1263,
    "title": "The Three Musketeers / The Four Musketeers: Two Films by Richard Lester",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/2085-51259520a591e486478292d7c44d25ed/vTjIL84GfnnUQPTOxsv6pDReCUHiCH_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/2085-51259520a591e486478292d7c44d25ed/vTjIL84GfnnUQPTOxsv6pDReCUHiCH_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/2085-51259520a591e486478292d7c44d25ed/vTjIL84GfnnUQPTOxsv6pDReCUHiCH_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/2085-51259520a591e486478292d7c44d25ed/vTjIL84GfnnUQPTOxsv6pDReCUHiCH_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/7974-the-three-musketeers-the-four-musketeers-two-films-by-richard-lester",
    "spineColor": "#573222",
    "titleZh": "三剑客与四剑客：理查德·莱斯特双片集",
    "year": "1973–1974",
    "country": "United Kingdom / Panama",
    "colorMode": "Color",
    "synopsis": "Richard Lester’s exuberant, star-studded swashbuckling adaptations of Alexandre Dumas’s classic adventure.",
    "includedFilms": [
      {
        "title": "The Three Musketeers",
        "titleZh": "三个火枪手",
        "year": 1973,
        "director": "Richard Lester"
      },
      {
        "title": "The Four Musketeers",
        "titleZh": "四个火枪手",
        "year": 1974,
        "director": "Richard Lester"
      }
    ]
  },
  "boxset-769": {
    "id": "boxset-769",
    "criterionId": 769,
    "kind": "boxset",
    "spineNumber": null,
    "title": "America Lost and Found: The BBS Story",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1864-79581df36332f7a1f027b81311c9e0f9/j8fKXLhpRU7m0dGwebBdwZLgrXaO26_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1864-79581df36332f7a1f027b81311c9e0f9/j8fKXLhpRU7m0dGwebBdwZLgrXaO26_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1864-79581df36332f7a1f027b81311c9e0f9/j8fKXLhpRU7m0dGwebBdwZLgrXaO26_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1864-79581df36332f7a1f027b81311c9e0f9/j8fKXLhpRU7m0dGwebBdwZLgrXaO26_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/769-america-lost-and-found-the-bbs-story",
    "spineColor": "#2d3b4e",
    "titleZh": "迷失与重寻的美国：BBS物语",
    "year": "1968–1972",
    "country": "United States",
    "colorMode": "Color",
    "synopsis": "Seven landmarks of the New Hollywood revolution produced by BBS, including Easy Rider, Five Easy Pieces, and The Last Picture Show.",
    "includedFilms": [
      {
        "title": "Head",
        "titleZh": "头部",
        "year": 1968,
        "director": "Bob Rafelson"
      },
      {
        "title": "Easy Rider",
        "titleZh": "逍遥骑士",
        "year": 1969,
        "director": "Dennis Hopper"
      },
      {
        "title": "Five Easy Pieces",
        "titleZh": "五支歌",
        "year": 1970,
        "director": "Bob Rafelson"
      },
      {
        "title": "Drive, He Said",
        "titleZh": "他说，开车",
        "year": 1970,
        "director": "Jack Nicholson"
      },
      {
        "title": "A Safe Place",
        "titleZh": "安全的地方",
        "year": 1971,
        "director": "Henry Jaglom"
      },
      {
        "title": "The Last Picture Show",
        "titleZh": "最后一场电影",
        "year": 1971,
        "director": "Peter Bogdanovich"
      },
      {
        "title": "The King of Marvin Gardens",
        "titleZh": "马文花园之王",
        "year": 1972,
        "director": "Bob Rafelson"
      }
    ]
  },
  "film-571": {
    "id": "film-571",
    "criterionId": 571,
    "kind": "film",
    "spineNumber": 445,
    "title": "The Earrings of Madame de . . .",
    "director": "Max Ophuls",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/a536a3fb3af463edd2e64152b9661f5c/vwUO7GHWr8ltPBhvvDbO51GIRnqIDL_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/a536a3fb3af463edd2e64152b9661f5c/vwUO7GHWr8ltPBhvvDbO51GIRnqIDL_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/a536a3fb3af463edd2e64152b9661f5c/vwUO7GHWr8ltPBhvvDbO51GIRnqIDL_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/a536a3fb3af463edd2e64152b9661f5c/vwUO7GHWr8ltPBhvvDbO51GIRnqIDL_large.jpg",
    "officialUrl": "https://www.criterion.com/films/571-the-earrings-of-madame-de",
    "spineColor": "#3a2e38",
    "originalTitle": "Madame de...",
    "titleZh": "伯爵夫人的耳环",
    "year": 1953,
    "country": "France / Italy",
    "runtimeMinutes": 105,
    "colorMode": "Black & White",
    "synopsis": "Max Ophuls’s gliding camera follows a pair of diamond earrings passing from hand to hand across Belle Époque Parisian high society.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Commentary: Susan White and Gaylyn Studlar",
      "Greta Gerwig on THE EARRINGS OF MADAME DE . . .",
      "Edgar Wright on THE EARRINGS OF MADAME DE...",
      "Paul Thomas Anderson on THE EARRINGS OF MADAME DE..., 2008",
      "Ophuls’s Collaborators: Marc Frédérix",
      "Ophuls’s Collaborators: Alain Jessua",
      "Ophuls’s Collaborators: Annette Wademant",
      "Tag Gallagher Video Essay"
    ]
  },
  "boxset-1554": {
    "id": "boxset-1554",
    "criterionId": 1554,
    "kind": "boxset",
    "spineNumber": null,
    "title": "Police Story / Police Story 2",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1937-aff2f45a419934209b08d3a4845d45be/tRxqeUPiDPindtwZmutJ5SCGXzezgX_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1937-aff2f45a419934209b08d3a4845d45be/tRxqeUPiDPindtwZmutJ5SCGXzezgX_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1937-aff2f45a419934209b08d3a4845d45be/tRxqeUPiDPindtwZmutJ5SCGXzezgX_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1937-aff2f45a419934209b08d3a4845d45be/tRxqeUPiDPindtwZmutJ5SCGXzezgX_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/1554-police-story-police-story-2",
    "spineColor": "#8c2623",
    "titleZh": "警察故事1&2套装",
    "year": "1985–1988",
    "country": "Hong Kong",
    "colorMode": "Color",
    "synopsis": "Jackie Chan directs and stars in two virtuosic Hong Kong action-comedy milestones filled with death-defying practical stunt choreography.",
    "includedFilms": [
      {
        "title": "Police Story",
        "titleZh": "警察故事",
        "year": 1985,
        "director": "Jackie Chan"
      },
      {
        "title": "Police Story 2",
        "titleZh": "警察故事续集",
        "year": 1988,
        "director": "Jackie Chan"
      }
    ]
  },
  "film-27783": {
    "id": "film-27783",
    "criterionId": 27783,
    "kind": "film",
    "spineNumber": 622,
    "title": "Weekend",
    "director": "Andrew Haigh",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/d1e2ba30b364ffc12fe3df0444446f74/eZcn64qtLp6iyb6dgTe4ef9iYSvCsb_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/d1e2ba30b364ffc12fe3df0444446f74/eZcn64qtLp6iyb6dgTe4ef9iYSvCsb_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/d1e2ba30b364ffc12fe3df0444446f74/eZcn64qtLp6iyb6dgTe4ef9iYSvCsb_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/d1e2ba30b364ffc12fe3df0444446f74/eZcn64qtLp6iyb6dgTe4ef9iYSvCsb_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27783-weekend",
    "spineColor": "#2b3b42",
    "titleZh": "周末时光",
    "year": 2011,
    "country": "United Kingdom",
    "runtimeMinutes": 97,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "A casual Friday night encounter in Nottingham blossoms into an intimate, honest forty-eight-hour romance.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Andrew Haigh’s WEEKEND",
      "The Sex Scenes of WEEKEND",
      "WEEKEND Audition Tape",
      "Chris New’s WEEKEND Footage",
      "Quinnford + Scout on WEEKEND",
      "Cahuenga Blvd.",
      "Five Miles Out"
    ]
  },
  "film-28661": {
    "id": "film-28661",
    "criterionId": 28661,
    "kind": "film",
    "spineNumber": 837,
    "title": "Dekalog",
    "director": "Krzysztof Kieślowski",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/68df1877f011e5cc0d15378352c8d8a1/gr0TBE0B2FkVmq5BPOeS3xlzufID1T_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/68df1877f011e5cc0d15378352c8d8a1/gr0TBE0B2FkVmq5BPOeS3xlzufID1T_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/68df1877f011e5cc0d15378352c8d8a1/gr0TBE0B2FkVmq5BPOeS3xlzufID1T_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/68df1877f011e5cc0d15378352c8d8a1/gr0TBE0B2FkVmq5BPOeS3xlzufID1T_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28661-dekalog",
    "spineColor": "#2c2f33",
    "titleZh": "十诫",
    "year": 1989,
    "country": "Poland",
    "runtimeMinutes": 572,
    "colorMode": "Color",
    "synopsis": "Krzysztof Kieślowski’s monumental ten-part cycle of moral dramas set among residents of a Warsaw housing complex.",
    "originalTitle": "Dekalog, trzy",
    "languages": [
      "Polish"
    ]
  },
  "boxset-844": {
    "id": "boxset-844",
    "criterionId": 844,
    "kind": "boxset",
    "spineNumber": 587,
    "title": "Three Colors",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "4K UHD + Blu-ray",
        "discs": 6,
        "srp": "$124.95"
      },
      {
        "format": "DVD",
        "discs": 4,
        "srp": "$79.95"
      }
    ],
    "primaryFormat": "4K UHD + Blu-ray",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1841-3ab3e39d4fbbf677631b93028f6045ea/jFU59ZGM56ObO24vNH29PZRGa1EBzM_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1841-3ab3e39d4fbbf677631b93028f6045ea/jFU59ZGM56ObO24vNH29PZRGa1EBzM_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1841-3ab3e39d4fbbf677631b93028f6045ea/jFU59ZGM56ObO24vNH29PZRGa1EBzM_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1841-3ab3e39d4fbbf677631b93028f6045ea/jFU59ZGM56ObO24vNH29PZRGa1EBzM_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/844-three-colors",
    "synopsis": "This boldly cinematic trio of stories about love and loss, from Krzysztof Kieślowski, was a defining event of the art-house boom of the 1990s. The films are named for the colors of the French flag and stand for the tenets of the French Revolution—liberty, equality, and fraternity—but that hardly begins to explain their enigmatic beauty and rich humanity. Set in Paris, Warsaw, and Geneva, and ranging from tragedy to comedy, Blue, White, and Red (Kieślowski’s final film) examine with artistic clarity a group of ambiguously interconnected people experiencing profound personal disruptions. Marked by intoxicating cinematography and stirring performances by Juliette Binoche, Julie Delpy, Irène Jacob, and Jean-Louis Trintignant, Kieślowski’s Three Colors is a benchmark of contemporary cinema.",
    "spineColor": "#1b2e4b",
    "titleZh": "蓝白红三部曲",
    "year": "1993–1994",
    "country": "France / Poland / Switzerland",
    "colorMode": "Color",
    "supportStillUrl": "https://images.criterion.com/product_images/1942-bd5a29a71a56fad6cb52b5ba518689c0/V91IrElRVK4ORZrspz5ZwcMTeMVD32_original.jpg",
    "spineAccentColor": "#d93829",
    "includedFilms": [
      {
        "title": "Three Colors: Blue",
        "titleZh": "蓝白红三部曲之蓝",
        "year": 1993,
        "director": "Krzysztof Kieślowski"
      },
      {
        "title": "Three Colors: White",
        "titleZh": "蓝白红三部曲之白",
        "year": 1994,
        "director": "Krzysztof Kieślowski"
      },
      {
        "title": "Three Colors: Red",
        "titleZh": "蓝白红三部曲之红",
        "year": 1994,
        "director": "Krzysztof Kieślowski"
      }
    ]
  },
  "film-216": {
    "id": "film-216",
    "criterionId": 216,
    "kind": "film",
    "spineNumber": 381,
    "title": "La haine",
    "director": "Mathieu Kassovitz",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/726755430bd298a5aa424f68a792bcea/aQ0KQhoip19olkpwhmNbrAfMY6qhAB_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/726755430bd298a5aa424f68a792bcea/aQ0KQhoip19olkpwhmNbrAfMY6qhAB_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/726755430bd298a5aa424f68a792bcea/aQ0KQhoip19olkpwhmNbrAfMY6qhAB_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/726755430bd298a5aa424f68a792bcea/aQ0KQhoip19olkpwhmNbrAfMY6qhAB_large.jpg",
    "officialUrl": "https://www.criterion.com/films/216-la-haine",
    "spineColor": "#1d1e22",
    "titleZh": "怒火青春",
    "year": 1995,
    "country": "France",
    "runtimeMinutes": 98,
    "colorMode": "Black & White",
    "synopsis": "Mathieu Kassovitz tracks three young friends across twenty-four combustible hours in the Parisian banlieues after a night of unrest.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Commentary: Mathieu Kassovitz",
      "Jodie Foster on LA HAINE",
      "Social Dynamite",
      "Preparing for the Shoot",
      "The Making of a Scene",
      "LA HAINE Deleted Scene: Rooftop Party",
      "LA HAINE Deleted Scene: Rooftop Afterword by Mathieu Kassovitz",
      "LA HAINE Deleted Scene: Homeless Man"
    ]
  },
  "film-28852": {
    "id": "film-28852",
    "criterionId": 28852,
    "kind": "film",
    "spineNumber": 834,
    "title": "Blood Simple",
    "director": "Joel Coen",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/c9b92be8b6574457e9dee1280eb5526d/k7ajDld6m5lgHmq8HxxwO1ZroUllt8_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/c9b92be8b6574457e9dee1280eb5526d/k7ajDld6m5lgHmq8HxxwO1ZroUllt8_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/c9b92be8b6574457e9dee1280eb5526d/k7ajDld6m5lgHmq8HxxwO1ZroUllt8_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/c9b92be8b6574457e9dee1280eb5526d/k7ajDld6m5lgHmq8HxxwO1ZroUllt8_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28852-blood-simple",
    "spineColor": "#5c1f1d",
    "titleZh": "血迷宫",
    "year": 1984,
    "country": "United States",
    "runtimeMinutes": 96,
    "colorMode": "Color",
    "synopsis": "The Coen brothers’ razor-sharp Texas neo-noir debut unfolds a cascading web of infidelity, double-crosses, and fatal misunderstandings.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "BLOOD SIMPLE Edition Intro",
      "The Viewer Who Knew Just Enough: Point of View in BLOOD SIMPLE",
      "Megan Abbott on BLOOD SIMPLE",
      "Bill Hader on BLOOD SIMPLE",
      "Guillermo del Toro on BLOOD SIMPLE",
      "Janus Films at the Castro Theatre",
      "BLOOD SIMPLE Storyboards",
      "Dave Eggers and the Coen Brothers on BLOOD SIMPLE"
    ]
  },
  "film-548": {
    "id": "film-548",
    "criterionId": 548,
    "kind": "film",
    "spineNumber": 259,
    "title": "Fat Girl",
    "director": "Catherine Breillat",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/1e5cd8597637106d520f2598d6c30ac4/jD5LJNLBLglH8acNU9vzoGzVa6fUZv_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/1e5cd8597637106d520f2598d6c30ac4/jD5LJNLBLglH8acNU9vzoGzVa6fUZv_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/1e5cd8597637106d520f2598d6c30ac4/jD5LJNLBLglH8acNU9vzoGzVa6fUZv_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/1e5cd8597637106d520f2598d6c30ac4/jD5LJNLBLglH8acNU9vzoGzVa6fUZv_large.jpg",
    "officialUrl": "https://www.criterion.com/films/548-fat-girl",
    "spineColor": "#362738",
    "originalTitle": "À ma sœur!",
    "titleZh": "胖女孩",
    "year": 2001,
    "country": "France / Italy",
    "runtimeMinutes": 86,
    "colorMode": "Color",
    "synopsis": "Catherine Breillat’s unflinching coming-of-age drama follows two starkly different sisters during a tense family seaside holiday.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "The Making of FAT GIRL",
      "Catherine Breillat on FAT GIRL, 2001, Berlin",
      "Catherine Breillat on FAT GIRL, 2004",
      "FAT GIRL U.S. Trailer"
    ]
  },
  "film-2364": {
    "id": "film-2364",
    "criterionId": 2364,
    "kind": "film",
    "spineNumber": 489,
    "title": "Monsoon Wedding",
    "director": "Mira Nair",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/997a5a96686603b61e03b3ec22fa9681/rrHIBqqA7DOm7hMlMLX0DjRzsyETpF_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/997a5a96686603b61e03b3ec22fa9681/rrHIBqqA7DOm7hMlMLX0DjRzsyETpF_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/997a5a96686603b61e03b3ec22fa9681/rrHIBqqA7DOm7hMlMLX0DjRzsyETpF_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/997a5a96686603b61e03b3ec22fa9681/rrHIBqqA7DOm7hMlMLX0DjRzsyETpF_large.jpg",
    "officialUrl": "https://www.criterion.com/films/2364-monsoon-wedding",
    "spineColor": "#964622",
    "titleZh": "季风婚宴",
    "year": 2001,
    "country": "India",
    "runtimeMinutes": 114,
    "colorMode": "Color",
    "synopsis": "Mira Nair’s exuberant Golden Lion winner weaves five intersecting stories during an elaborate Punjabi wedding in Delhi.",
    "languages": [
      "Hindi"
    ]
  },
  "film-28113": {
    "id": "film-28113",
    "criterionId": 28113,
    "kind": "film",
    "spineNumber": 743,
    "title": "La Ciénaga",
    "director": "Lucrecia Martel",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/1c5fca8c40bb66746852edac6075a4c4/bfd4HXVR74XrJEepgJMYmJRi7zvIv7_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/1c5fca8c40bb66746852edac6075a4c4/bfd4HXVR74XrJEepgJMYmJRi7zvIv7_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/1c5fca8c40bb66746852edac6075a4c4/bfd4HXVR74XrJEepgJMYmJRi7zvIv7_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/1c5fca8c40bb66746852edac6075a4c4/bfd4HXVR74XrJEepgJMYmJRi7zvIv7_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28113-la-cienaga",
    "spineColor": "#364432",
    "titleZh": "沼泽",
    "year": 2001,
    "country": "Argentina / France / Spain",
    "runtimeMinutes": 103,
    "colorMode": "Color",
    "synopsis": "Lucrecia Martel’s atmospheric debut immerses viewers in the humid, decaying country estate of a bourgeois Argentine family.",
    "languages": [
      "Spanish"
    ],
    "specialFeatures": [
      "Lucrecia Martel on LA CIÉNAGA",
      "Visual Strategies in LA CIÉNAGA",
      "Barry Jenkins on LA CIÉNAGA",
      "Andrés Di Tella on LA CIÉNAGA"
    ]
  },
  "film-716": {
    "id": "film-716",
    "criterionId": 716,
    "kind": "film",
    "spineNumber": 162,
    "title": "Ratcatcher",
    "director": "Lynne Ramsay",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/5bf1d333af8ac236555ae0860435fe48/hW7oRMoZTnoI0C67ZL5hi3XZzNTtVL_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/5bf1d333af8ac236555ae0860435fe48/hW7oRMoZTnoI0C67ZL5hi3XZzNTtVL_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/5bf1d333af8ac236555ae0860435fe48/hW7oRMoZTnoI0C67ZL5hi3XZzNTtVL_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/5bf1d333af8ac236555ae0860435fe48/hW7oRMoZTnoI0C67ZL5hi3XZzNTtVL_large.jpg",
    "officialUrl": "https://www.criterion.com/films/716-ratcatcher",
    "spineColor": "#2f3d44",
    "titleZh": "捕鼠者",
    "year": 1999,
    "country": "United Kingdom",
    "runtimeMinutes": 93,
    "colorMode": "Color",
    "synopsis": "Lynne Ramsay’s poetic debut views 1973 Glasgow during a garbage collectors’ strike through the eyes of a twelve-year-old boy.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Lynne Ramsay on RATCATCHER, 2002",
      "Lynne Ramsay on RATCATCHER, 2021",
      "Small Deaths",
      "Kill the Day",
      "Gasman"
    ]
  },
  "film-691": {
    "id": "film-691",
    "criterionId": 691,
    "kind": "film",
    "spineNumber": 152,
    "title": "George Washington",
    "director": "David Gordon Green",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/a73475b70493622e2b88524df1c8e040/ls8lqlIoz36jroS7stPy7lfhWmzKD5_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/a73475b70493622e2b88524df1c8e040/ls8lqlIoz36jroS7stPy7lfhWmzKD5_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/a73475b70493622e2b88524df1c8e040/ls8lqlIoz36jroS7stPy7lfhWmzKD5_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/a73475b70493622e2b88524df1c8e040/ls8lqlIoz36jroS7stPy7lfhWmzKD5_large.jpg",
    "officialUrl": "https://www.criterion.com/films/691-george-washington",
    "spineColor": "#453a2e",
    "titleZh": "乔治·华盛顿",
    "year": 2000,
    "country": "United States",
    "runtimeMinutes": 90,
    "colorMode": "Color",
    "synopsis": "David Gordon Green’s lyrical debut captures a group of kids navigating innocence and sudden tragedy in a quiet North Carolina industrial town.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: David Gordon Green, Tim Orr, and Paul Schneider",
      "David Lowery on GEORGE WASHINGTON",
      "Jonathan Lethem on GEORGE WASHINGTON",
      "GEORGE WASHINGTON Deleted Scene",
      "GEORGE WASHINGTON Cast Reunion",
      "David Gordon Green with Charlie Rose on GEORGE WASHINGTON",
      "Pleasant Grove",
      "Physical Pinball"
    ]
  },
  "film-307": {
    "id": "film-307",
    "criterionId": 307,
    "kind": "film",
    "spineNumber": 138,
    "title": "Rashomon",
    "director": "Akira Kurosawa",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/21d6c647d6b04343bcb9a475c8bf161e/mCz7xlfXoonwsP48ZmChNuVOxzzHRT_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/21d6c647d6b04343bcb9a475c8bf161e/mCz7xlfXoonwsP48ZmChNuVOxzzHRT_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/21d6c647d6b04343bcb9a475c8bf161e/mCz7xlfXoonwsP48ZmChNuVOxzzHRT_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/21d6c647d6b04343bcb9a475c8bf161e/mCz7xlfXoonwsP48ZmChNuVOxzzHRT_large.jpg",
    "officialUrl": "https://www.criterion.com/films/307-rashomon",
    "spineColor": "#232528",
    "titleZh": "罗生门",
    "year": 1950,
    "country": "Japan",
    "runtimeMinutes": 88,
    "colorMode": "Black & White",
    "synopsis": "Akira Kurosawa’s landmark inquiry into truth and memory recounts a samurai’s murder from four contradictory eyewitness perspectives.",
    "originalTitle": "羅生門",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "Commentary: Donald Richie",
      "Spike Lee on RASHOMON",
      "Robert Altman on RASHOMON",
      "Paul Feig on RASHOMON",
      "Philip Kaufman on RASHOMON",
      "Julie Taymor on RASHOMON",
      "The World of Kazuo Miyagawa",
      "RASHOMON U.S. Trailer"
    ]
  },
  "film-268": {
    "id": "film-268",
    "criterionId": 268,
    "kind": "film",
    "spineNumber": 408,
    "title": "Breathless",
    "director": "Jean-Luc Godard",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/cbbba20dd4d6cc66800de5b92278ce57/LsVjs5RCEvtZRI65Qd3c2XJk1mhCxa_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/cbbba20dd4d6cc66800de5b92278ce57/LsVjs5RCEvtZRI65Qd3c2XJk1mhCxa_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/cbbba20dd4d6cc66800de5b92278ce57/LsVjs5RCEvtZRI65Qd3c2XJk1mhCxa_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/cbbba20dd4d6cc66800de5b92278ce57/LsVjs5RCEvtZRI65Qd3c2XJk1mhCxa_large.jpg",
    "officialUrl": "https://www.criterion.com/films/268-breathless",
    "spineColor": "#1d2d44",
    "originalTitle": "À bout de souffle",
    "titleZh": "筋疲力尽",
    "year": 1960,
    "country": "France",
    "runtimeMinutes": 90,
    "colorMode": "Black & White",
    "synopsis": "Jean-Luc Godard’s revolutionary French New Wave manifesto pairs Jean-Paul Belmondo and Jean Seberg in an electric Parisian romance on the run.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Spotlight on BREATHLESS",
      "BREATHLESS: Archival Interviews",
      "Coutard and Rissient on BREATHLESS",
      "Pennebaker on BREATHLESS",
      "BREATHLESS as Criticism",
      "Jean Seberg: A Video Essay by Mark Rappaport",
      "Jean Seberg on BREATHLESS"
    ]
  },
  "boxset-1055": {
    "id": "boxset-1055",
    "criterionId": 1055,
    "kind": "boxset",
    "spineNumber": 713,
    "title": "The Essential Jacques Demy",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1827-340d95a9dc4160151fad3b6ee59da757/g1SkfwOWOBrY9ryHCbnk9w9KcU5iJW_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1827-340d95a9dc4160151fad3b6ee59da757/g1SkfwOWOBrY9ryHCbnk9w9KcU5iJW_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1827-340d95a9dc4160151fad3b6ee59da757/g1SkfwOWOBrY9ryHCbnk9w9KcU5iJW_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1827-340d95a9dc4160151fad3b6ee59da757/g1SkfwOWOBrY9ryHCbnk9w9KcU5iJW_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/1055-the-essential-jacques-demy",
    "spineColor": "#2c4c6e",
    "titleZh": "雅克·德米典藏套装",
    "year": "1961–1982",
    "country": "France",
    "colorMode": "Color / B&W",
    "synopsis": "Six enchanting films by Jacques Demy—including Lola, The Umbrellas of Cherbourg, and The Young Girls of Rochefort.",
    "includedFilms": [
      {
        "title": "Lola",
        "titleZh": "萝拉",
        "year": 1961,
        "director": "Jacques Demy"
      },
      {
        "title": "Bay of Angels",
        "titleZh": "天使湾",
        "year": 1963,
        "director": "Jacques Demy"
      },
      {
        "title": "The Umbrellas of Cherbourg",
        "titleZh": "瑟堡的雨伞",
        "year": 1964,
        "director": "Jacques Demy"
      },
      {
        "title": "The Young Girls of Rochefort",
        "titleZh": "柳媚花娇",
        "year": 1967,
        "director": "Jacques Demy"
      },
      {
        "title": "Donkey Skin",
        "titleZh": "驴皮公主",
        "year": 1970,
        "director": "Jacques Demy"
      },
      {
        "title": "Une chambre en ville",
        "titleZh": "城里的房间",
        "year": 1982,
        "director": "Jacques Demy"
      }
    ]
  },
  "boxset-1069": {
    "id": "boxset-1069",
    "criterionId": 1069,
    "kind": "boxset",
    "spineNumber": 729,
    "title": "The Complete Jacques Tati",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1826-74abafd9cdfb81dc87d1738ec3c99693/VZ6wkU3rR5LF2srqIn918sRLIBPOl8_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1826-74abafd9cdfb81dc87d1738ec3c99693/VZ6wkU3rR5LF2srqIn918sRLIBPOl8_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1826-74abafd9cdfb81dc87d1738ec3c99693/VZ6wkU3rR5LF2srqIn918sRLIBPOl8_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1826-74abafd9cdfb81dc87d1738ec3c99693/VZ6wkU3rR5LF2srqIn918sRLIBPOl8_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/1069-the-complete-jacques-tati",
    "spineColor": "#3b4e5a",
    "titleZh": "雅克·塔蒂全集",
    "year": "1949–1974",
    "country": "France",
    "colorMode": "Color / B&W",
    "synopsis": "Every feature and short by French comic visionary Jacques Tati, from Jour de fête and Mon oncle to the architectural marvel PlayTime.",
    "includedFilms": [
      {
        "title": "Jour de fête",
        "titleZh": "节日",
        "year": 1949,
        "director": "Jacques Tati"
      },
      {
        "title": "Monsieur Hulot’s Holiday",
        "titleZh": "于洛先生的假期",
        "year": 1953,
        "director": "Jacques Tati"
      },
      {
        "title": "Mon oncle",
        "titleZh": "我的舅舅",
        "year": 1958,
        "director": "Jacques Tati"
      },
      {
        "title": "PlayTime",
        "titleZh": "玩乐时间",
        "year": 1967,
        "director": "Jacques Tati"
      },
      {
        "title": "Trafic",
        "titleZh": "交通",
        "year": 1971,
        "director": "Jacques Tati"
      },
      {
        "title": "Parade",
        "titleZh": "游行",
        "year": 1974,
        "director": "Jacques Tati"
      }
    ]
  },
  "film-28596": {
    "id": "film-28596",
    "criterionId": 28596,
    "kind": "film",
    "spineNumber": 804,
    "title": "A Brighter Summer Day",
    "director": "Edward Yang",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/b687152dacf0e24ed0cca73e411572c7/xRGfRb80dpUeQ6IJGG8hjNwXpppDHF_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/b687152dacf0e24ed0cca73e411572c7/xRGfRb80dpUeQ6IJGG8hjNwXpppDHF_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/b687152dacf0e24ed0cca73e411572c7/xRGfRb80dpUeQ6IJGG8hjNwXpppDHF_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/b687152dacf0e24ed0cca73e411572c7/xRGfRb80dpUeQ6IJGG8hjNwXpppDHF_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28596-a-brighter-summer-day",
    "spineColor": "#1e2736",
    "originalTitle": "Guling jie shaonian sharen shijian",
    "titleZh": "牯岭街少年杀人事件",
    "year": 1991,
    "country": "Taiwan",
    "runtimeMinutes": 237,
    "colorMode": "Color",
    "synopsis": "Edward Yang’s towering four-hour epic of 1960s Taipei weaves teen gangs, rock-and-roll, and political unease around a quiet schoolboy.",
    "languages": [
      "Mandarin"
    ],
    "specialFeatures": [
      "Commentary: Tony Rayns",
      "Spotlight on Edward Yang",
      "Paul Dano on A BRIGHTER SUMMER DAY",
      "Richard Peña on A BRIGHTER SUMMER DAY",
      "Likely Consequence",
      "Chen Chang on A BRIGHTER SUMMER DAY"
    ]
  },
  "boxset-369": {
    "id": "boxset-369",
    "criterionId": 369,
    "kind": "boxset",
    "spineNumber": 232,
    "title": "A Story of Floating Weeds / Floating Weeds: Two Films by Yasujiro Ozu",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/2055-c9812d001708a6e844bc16be4b7c5d16/DcMM1I3Mce4WYCzldIxjVA8JxwJudD_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/2055-c9812d001708a6e844bc16be4b7c5d16/DcMM1I3Mce4WYCzldIxjVA8JxwJudD_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/2055-c9812d001708a6e844bc16be4b7c5d16/DcMM1I3Mce4WYCzldIxjVA8JxwJudD_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/2055-c9812d001708a6e844bc16be4b7c5d16/DcMM1I3Mce4WYCzldIxjVA8JxwJudD_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/369-a-story-of-floating-weeds-floating-weeds-two-films-by-yasujiro-ozu",
    "spineColor": "#7c2c27",
    "titleZh": "浮草物语 / 浮草：小津安二郎双片集",
    "year": "1934–1959",
    "country": "Japan",
    "colorMode": "Color / B&W",
    "synopsis": "Yasujiro Ozu’s poignant 1934 silent tale of a traveling kabuki actor paired with his sumptuous 1959 color remake.",
    "includedFilms": [
      {
        "title": "A Story of Floating Weeds",
        "titleZh": "浮草物语",
        "year": 1934,
        "director": "Yasujiro Ozu"
      },
      {
        "title": "Floating Weeds",
        "titleZh": "浮草",
        "year": 1959,
        "director": "Yasujiro Ozu"
      }
    ]
  },
  "film-719": {
    "id": "film-719",
    "criterionId": 719,
    "kind": "film",
    "spineNumber": 166,
    "title": "Down by Law",
    "director": "Jim Jarmusch",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/971acca4acd64f837918ecb57ceae1b9/SE268veW5ULrxyQYNfzZrmscGa4E6I_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/971acca4acd64f837918ecb57ceae1b9/SE268veW5ULrxyQYNfzZrmscGa4E6I_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/971acca4acd64f837918ecb57ceae1b9/SE268veW5ULrxyQYNfzZrmscGa4E6I_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/971acca4acd64f837918ecb57ceae1b9/SE268veW5ULrxyQYNfzZrmscGa4E6I_large.jpg",
    "officialUrl": "https://www.criterion.com/films/719-down-by-law",
    "spineColor": "#1f2329",
    "titleZh": "不法之徒",
    "year": 1986,
    "country": "United States",
    "runtimeMinutes": 107,
    "colorMode": "Black & White",
    "synopsis": "Tom Waits, John Lurie, and Roberto Benigni share a New Orleans jail cell in Jim Jarmusch’s deadpan black-and-white neo-beat fable.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Robby Müller on DOWN BY LAW",
      "Bill Hader on DOWN BY LAW",
      "DOWN BY LAW Cannes Film Festival: Press Conference",
      "DOWN BY LAW Cannes Film Festival: John Lurie",
      "DOWN BY LAW Outtakes",
      "“It’s All Right with Me”",
      "Jim Jarmusch on “It’s All Right with Me”",
      "DOWN BY LAW Q&A with Jim Jarmusch"
    ]
  },
  "film-29011": {
    "id": "film-29011",
    "criterionId": 29011,
    "kind": "film",
    "spineNumber": 1033,
    "title": "The Cameraman",
    "director": "Edward Sedgwick",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/90d1588f26d521c2b541228f9c27678b/Ub738mdF5Fe7LudeJsl2GKj5EpaG6h_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/90d1588f26d521c2b541228f9c27678b/Ub738mdF5Fe7LudeJsl2GKj5EpaG6h_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/90d1588f26d521c2b541228f9c27678b/Ub738mdF5Fe7LudeJsl2GKj5EpaG6h_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/90d1588f26d521c2b541228f9c27678b/Ub738mdF5Fe7LudeJsl2GKj5EpaG6h_large.jpg",
    "officialUrl": "https://www.criterion.com/films/29011-the-cameraman",
    "spineColor": "#2c2b28",
    "titleZh": "摄影师",
    "year": 1928,
    "country": "United States",
    "runtimeMinutes": 76,
    "colorMode": "Black & White",
    "synopsis": "Buster Keaton plays a hapless tintype photographer striving to become an MGM newsreel cameraman to win the girl he loves.",
    "languages": [
      "English"
    ]
  },
  "film-948": {
    "id": "film-948",
    "criterionId": 948,
    "kind": "film",
    "spineNumber": 267,
    "title": "Kagemusha",
    "director": "Akira Kurosawa",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/aae58b8d817543ffc1b0a43d3ffbd363/jhMw3FZeBgFrnJ6KMyfot9SkkHaA95_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/aae58b8d817543ffc1b0a43d3ffbd363/jhMw3FZeBgFrnJ6KMyfot9SkkHaA95_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/aae58b8d817543ffc1b0a43d3ffbd363/jhMw3FZeBgFrnJ6KMyfot9SkkHaA95_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/aae58b8d817543ffc1b0a43d3ffbd363/jhMw3FZeBgFrnJ6KMyfot9SkkHaA95_large.jpg",
    "officialUrl": "https://www.criterion.com/films/948-kagemusha",
    "spineColor": "#7b2220",
    "titleZh": "影子武士",
    "year": 1980,
    "country": "Japan",
    "runtimeMinutes": 180,
    "colorMode": "Color",
    "synopsis": "Akira Kurosawa’s richly colored samurai epic follows a petty thief recruited to impersonate a fallen warlord to keep rival clans at bay.",
    "originalTitle": "影武者",
    "languages": [
      "Japanese"
    ]
  },
  "film-29450": {
    "id": "film-29450",
    "criterionId": 29450,
    "kind": "film",
    "spineNumber": 965,
    "title": "Wanda",
    "director": "Barbara Loden",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/6b94d52257de3f4b10d82fc0ff759d18/NtDa9MzcQMLF4K8R6XPI7DuDWWnNhM_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/6b94d52257de3f4b10d82fc0ff759d18/NtDa9MzcQMLF4K8R6XPI7DuDWWnNhM_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/6b94d52257de3f4b10d82fc0ff759d18/NtDa9MzcQMLF4K8R6XPI7DuDWWnNhM_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/6b94d52257de3f4b10d82fc0ff759d18/NtDa9MzcQMLF4K8R6XPI7DuDWWnNhM_large.jpg",
    "officialUrl": "https://www.criterion.com/films/29450-wanda",
    "spineColor": "#3e3730",
    "titleZh": "旺达",
    "year": 1970,
    "country": "United States",
    "runtimeMinutes": 102,
    "colorMode": "Color",
    "synopsis": "Barbara Loden writes, directs, and stars in this landmark independent portrait of a drifting coal-country woman falling in with a petty crook.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "John Waters on WANDA",
      "Rachel Kushner on WANDA",
      "Barbara Loden on “The Dick Cavett Show,” 1971",
      "The Frontier Experience"
    ]
  },
  "film-29646": {
    "id": "film-29646",
    "criterionId": 29646,
    "kind": "film",
    "spineNumber": 1042,
    "title": "Beau travail",
    "director": "Claire Denis",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/74d3d4f366a0062eeee5f5c24f4b23b5/iVTX3MfdNT6tCBqUjgleTlt072vahB_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/74d3d4f366a0062eeee5f5c24f4b23b5/iVTX3MfdNT6tCBqUjgleTlt072vahB_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/74d3d4f366a0062eeee5f5c24f4b23b5/iVTX3MfdNT6tCBqUjgleTlt072vahB_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/74d3d4f366a0062eeee5f5c24f4b23b5/iVTX3MfdNT6tCBqUjgleTlt072vahB_large.jpg",
    "officialUrl": "https://www.criterion.com/films/29646-beau-travail",
    "spineColor": "#223b4f",
    "titleZh": "军中禁恋",
    "year": 1999,
    "country": "France",
    "runtimeMinutes": 92,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Claire Denis’s hypnotic reimagining of Melville’s Billy Budd follows French Foreign Legionnaires training under the blazing Djibouti sun.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Claire Denis and Barry Jenkins on BEAU TRAVAIL",
      "Denis Lavant on BEAU TRAVAIL",
      "Gregoire Colin on BEAU TRAVAIL",
      "Agnès Godard on BEAU TRAVAIL",
      "Greta Gerwig on BEAU TRAVAIL",
      "BEAU TRAVAIL and the Dance Floor",
      "BEAU TRAVAIL Trailer"
    ]
  },
  "film-28767": {
    "id": "film-28767",
    "criterionId": 28767,
    "kind": "film",
    "spineNumber": 1007,
    "title": "Until the End of the World",
    "director": "Wim Wenders",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/b3f96aa9a8f3b101c3b15d898e927e77/e4OaI1MBzo1RV7HiR5L3cIkTK7gdjY_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/b3f96aa9a8f3b101c3b15d898e927e77/e4OaI1MBzo1RV7HiR5L3cIkTK7gdjY_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/b3f96aa9a8f3b101c3b15d898e927e77/e4OaI1MBzo1RV7HiR5L3cIkTK7gdjY_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/b3f96aa9a8f3b101c3b15d898e927e77/e4OaI1MBzo1RV7HiR5L3cIkTK7gdjY_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28767-until-the-end-of-the-world",
    "spineColor": "#1f2a44",
    "titleZh": "直到世界尽头",
    "year": 1991,
    "country": "Germany / France / Australia",
    "runtimeMinutes": 287,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Wim Wenders’s globe-spanning science-fiction road movie, presented in its monumental director’s cut, traces a futuristic chase at the turn of the millennium.",
    "originalTitle": "Bis ans Ende der Welt",
    "languages": [
      "German"
    ],
    "specialFeatures": [
      "UNTIL THE END OF THE WORLD Introduction",
      "Till the End of the World: Wim Wenders",
      "Wim Wenders and David Byrne on UNTIL THE END OF THE WORLD",
      "Wim Wenders Interview",
      "UNTIL THE END OF THE WORLD Deleted Scenes",
      "The Song",
      "Wim Wenders on UNTIL THE END OF THE WORLD",
      "Up-Down Under Roma"
    ]
  },
  "film-455": {
    "id": "film-455",
    "criterionId": 455,
    "kind": "film",
    "spineNumber": 297,
    "title": "Au hasard Balthazar",
    "director": "Robert Bresson",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/3bfeccc88c1706a5dd401df39582d7cf/eM5j469VIjNvWJjFs4OGOnOpTBbpXJ_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/3bfeccc88c1706a5dd401df39582d7cf/eM5j469VIjNvWJjFs4OGOnOpTBbpXJ_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/3bfeccc88c1706a5dd401df39582d7cf/eM5j469VIjNvWJjFs4OGOnOpTBbpXJ_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/3bfeccc88c1706a5dd401df39582d7cf/eM5j469VIjNvWJjFs4OGOnOpTBbpXJ_large.jpg",
    "officialUrl": "https://www.criterion.com/films/455-au-hasard-balthazar",
    "spineColor": "#2c2a29",
    "titleZh": "驴子巴特萨",
    "year": 1966,
    "country": "France / Sweden",
    "runtimeMinutes": 95,
    "colorMode": "Black & White",
    "synopsis": "Robert Bresson’s austere, deeply moving masterpiece traces the parallel fates of a mistreated donkey and the young woman who loves him.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Donald Richie on AU HASARD BALTHAZAR"
    ]
  },
  "film-456": {
    "id": "film-456",
    "criterionId": 456,
    "kind": "film",
    "spineNumber": 363,
    "title": "Mouchette",
    "director": "Robert Bresson",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/e88c90b3fe227b24d0eeb5d3558bfe4f/GUJXZmWIp68KHFVmnmISx8LIh9jqRl_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/e88c90b3fe227b24d0eeb5d3558bfe4f/GUJXZmWIp68KHFVmnmISx8LIh9jqRl_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/e88c90b3fe227b24d0eeb5d3558bfe4f/GUJXZmWIp68KHFVmnmISx8LIh9jqRl_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/e88c90b3fe227b24d0eeb5d3558bfe4f/GUJXZmWIp68KHFVmnmISx8LIh9jqRl_large.jpg",
    "officialUrl": "https://www.criterion.com/films/456-mouchette",
    "spineColor": "#272b2a",
    "titleZh": "穆谢特",
    "year": 1967,
    "country": "France",
    "runtimeMinutes": 78,
    "colorMode": "Black & White",
    "synopsis": "Robert Bresson brings unsentimental grace to Georges Bernanos’s story of a resilient fourteen-year-old girl enduring cruelty in rural France.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Commentary: Tony Rayns",
      "Au hasard Bresson",
      "Cinéma: Travelling"
    ]
  },
  "film-665": {
    "id": "film-665",
    "criterionId": 665,
    "kind": "film",
    "spineNumber": 226,
    "title": "Onibaba",
    "director": "Kaneto Shindo",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/e0fc371e56bef5749dc61aa890ad5d2e/GESrQUhGrAwZFXI5FVnOsR4gg0aiEj_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/e0fc371e56bef5749dc61aa890ad5d2e/GESrQUhGrAwZFXI5FVnOsR4gg0aiEj_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/e0fc371e56bef5749dc61aa890ad5d2e/GESrQUhGrAwZFXI5FVnOsR4gg0aiEj_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/e0fc371e56bef5749dc61aa890ad5d2e/GESrQUhGrAwZFXI5FVnOsR4gg0aiEj_large.jpg",
    "officialUrl": "https://www.criterion.com/films/665-onibaba",
    "spineColor": "#1c1e1c",
    "titleZh": "鬼婆",
    "year": 1964,
    "country": "Japan",
    "runtimeMinutes": 102,
    "colorMode": "Black & White",
    "synopsis": "Amid civil war and wind-swept reed marshes, two desperate women survive by ambushing stray samurai in Kaneto Shindo’s chilling folk-horror classic.",
    "originalTitle": "鬼婆",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "Commentary: Kaneto Shindo, Kei Sato, and Jitsuko Yoshimura",
      "Kaneto Shindo on ONIBABA",
      "ONIBABA Behind the Scenes"
    ]
  },
  "film-790": {
    "id": "film-790",
    "criterionId": 790,
    "kind": "film",
    "spineNumber": 235,
    "title": "The Leopard",
    "director": "Luchino Visconti",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/96833308352eedd79b50b2de8016a6c5/7IQOqWTrRuJg90rWrJZbK1VXI7aDcR_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/96833308352eedd79b50b2de8016a6c5/7IQOqWTrRuJg90rWrJZbK1VXI7aDcR_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/96833308352eedd79b50b2de8016a6c5/7IQOqWTrRuJg90rWrJZbK1VXI7aDcR_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/96833308352eedd79b50b2de8016a6c5/7IQOqWTrRuJg90rWrJZbK1VXI7aDcR_large.jpg",
    "officialUrl": "https://www.criterion.com/films/790-the-leopard",
    "spineColor": "#633824",
    "originalTitle": "Il gattopardo",
    "titleZh": "豹",
    "year": 1963,
    "country": "Italy / France",
    "runtimeMinutes": 185,
    "colorMode": "Color",
    "synopsis": "Burt Lancaster stars as an aristocratic Sicilian prince witnessing the twilight of his class during Italy’s unification in Luchino Visconti’s lavish epic.",
    "languages": [
      "Italian"
    ]
  },
  "film-229": {
    "id": "film-229",
    "criterionId": 229,
    "kind": "film",
    "spineNumber": 314,
    "title": "Pickpocket",
    "director": "Robert Bresson",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/0393b1514456110873c27c246596512a/RWW69Tp4DBKzuu2BSSd4Rh6MmATBXj_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/0393b1514456110873c27c246596512a/RWW69Tp4DBKzuu2BSSd4Rh6MmATBXj_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/0393b1514456110873c27c246596512a/RWW69Tp4DBKzuu2BSSd4Rh6MmATBXj_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/0393b1514456110873c27c246596512a/RWW69Tp4DBKzuu2BSSd4Rh6MmATBXj_large.jpg",
    "officialUrl": "https://www.criterion.com/films/229-pickpocket",
    "spineColor": "#222428",
    "titleZh": "扒手",
    "year": 1959,
    "country": "France",
    "runtimeMinutes": 75,
    "colorMode": "Black & White",
    "synopsis": "Robert Bresson’s spare, rhythmic study follows a young Parisian intellectual drawn into the balletic craft and moral abyss of pickpocketing.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Commentary: James Quandt",
      "Paul Schrader on PICKPOCKET",
      "The Models of PICKPOCKET",
      "“Cinépanorama”: PICKPOCKET",
      "Once There Was Everything",
      "Q&A on PICKPOCKET",
      "Kassagi"
    ]
  },
  "film-342": {
    "id": "film-342",
    "criterionId": 342,
    "kind": "film",
    "spineNumber": 285,
    "title": "Ashes and Diamonds",
    "director": "Andrzej Wajda",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/79fdfc7b70bc68259dd9c75d8a12684d/AtP0Z6p4KnQINmkSp0Q4bOYxH08q1D_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/79fdfc7b70bc68259dd9c75d8a12684d/AtP0Z6p4KnQINmkSp0Q4bOYxH08q1D_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/79fdfc7b70bc68259dd9c75d8a12684d/AtP0Z6p4KnQINmkSp0Q4bOYxH08q1D_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/79fdfc7b70bc68259dd9c75d8a12684d/AtP0Z6p4KnQINmkSp0Q4bOYxH08q1D_large.jpg",
    "officialUrl": "https://www.criterion.com/films/342-ashes-and-diamonds",
    "spineColor": "#26282e",
    "originalTitle": "Popiół i diament",
    "titleZh": "灰烬与钻石",
    "year": 1958,
    "country": "Poland",
    "runtimeMinutes": 103,
    "colorMode": "Black & White",
    "synopsis": "On the final day of World War II in Poland, a young resistance fighter faces a crisis of conscience over his last assassination order.",
    "languages": [
      "Polish"
    ],
    "specialFeatures": [
      "Commentary: Annette Insdorf",
      "On ASHES AND DIAMONDS",
      "ASHES AND DIAMONDS Behind-the-Scenes Newsreel",
      "ASHES AND DIAMONDS Video Essay"
    ]
  },
  "film-863": {
    "id": "film-863",
    "criterionId": 863,
    "kind": "film",
    "spineNumber": 298,
    "title": "Gate of Flesh",
    "director": "Seijun Suzuki",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/fa9db366fd1c40e24a3bc3a7be63ee38/KCubSyFFn3yISghF96tuDKBaDwb1oy_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/fa9db366fd1c40e24a3bc3a7be63ee38/KCubSyFFn3yISghF96tuDKBaDwb1oy_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/fa9db366fd1c40e24a3bc3a7be63ee38/KCubSyFFn3yISghF96tuDKBaDwb1oy_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/fa9db366fd1c40e24a3bc3a7be63ee38/KCubSyFFn3yISghF96tuDKBaDwb1oy_large.jpg",
    "officialUrl": "https://www.criterion.com/films/863-gate-of-flesh",
    "spineColor": "#82252f",
    "originalTitle": "Nikutai no mon",
    "titleZh": "肉体之门",
    "year": 1964,
    "country": "Japan",
    "runtimeMinutes": 90,
    "colorMode": "Color",
    "synopsis": "Seijun Suzuki unleashes bold pop-art color in this fierce drama about women struggling to survive in the bombed-out ruins of postwar Tokyo.",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "From the Ruins"
    ]
  },
  "boxset-982": {
    "id": "boxset-982",
    "criterionId": 982,
    "kind": "boxset",
    "spineNumber": 672,
    "title": "3 Films by Roberto Rossellini Starring Ingrid Bergman",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1832-5224e9ac2c95fb1ffa85d5fd11ddef38/6gMrpMnUAzE3BYCL3Zs6wRKUzyNZLM_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1832-5224e9ac2c95fb1ffa85d5fd11ddef38/6gMrpMnUAzE3BYCL3Zs6wRKUzyNZLM_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1832-5224e9ac2c95fb1ffa85d5fd11ddef38/6gMrpMnUAzE3BYCL3Zs6wRKUzyNZLM_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1832-5224e9ac2c95fb1ffa85d5fd11ddef38/6gMrpMnUAzE3BYCL3Zs6wRKUzyNZLM_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/982-3-films-by-roberto-rossellini-starring-ingrid-bergman",
    "spineColor": "#33312e",
    "titleZh": "罗西里尼与英格丽·褒曼三部曲",
    "year": "1950–1954",
    "country": "Italy",
    "colorMode": "Black & White",
    "synopsis": "Roberto Rossellini and Ingrid Bergman’s pioneering modernist collaborations: Stromboli, Europe ’51, and Journey to Italy.",
    "includedFilms": [
      {
        "title": "Stromboli",
        "titleZh": "火山边缘之恋",
        "year": 1950,
        "director": "Roberto Rossellini"
      },
      {
        "title": "Europe ’51",
        "titleZh": "1951年的欧洲",
        "year": 1952,
        "director": "Roberto Rossellini"
      },
      {
        "title": "Journey to Italy",
        "titleZh": "游览意大利",
        "year": 1954,
        "director": "Roberto Rossellini"
      }
    ]
  },
  "film-27914": {
    "id": "film-27914",
    "criterionId": 27914,
    "kind": "film",
    "spineNumber": 666,
    "title": "The Devil’s Backbone",
    "director": "Guillermo del Toro",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/2d2ca1ee563de89f50f5cbe2712903ec/8L4xcUeNLUCM7wiQxbxB9gT5w1Nlf4_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/2d2ca1ee563de89f50f5cbe2712903ec/8L4xcUeNLUCM7wiQxbxB9gT5w1Nlf4_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/2d2ca1ee563de89f50f5cbe2712903ec/8L4xcUeNLUCM7wiQxbxB9gT5w1Nlf4_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/2d2ca1ee563de89f50f5cbe2712903ec/8L4xcUeNLUCM7wiQxbxB9gT5w1Nlf4_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27914-the-devil-s-backbone",
    "spineColor": "#5e3b24",
    "originalTitle": "El espinazo del diablo",
    "titleZh": "鬼童院",
    "year": 2001,
    "country": "Spain / Mexico",
    "runtimeMinutes": 106,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Set at a remote orphanage during the Spanish Civil War, Guillermo del Toro’s gothic ghost story blends supernatural dread with human tragedy.",
    "languages": [
      "Spanish"
    ]
  },
  "film-28894": {
    "id": "film-28894",
    "criterionId": 28894,
    "kind": "film",
    "spineNumber": 1084,
    "title": "Mirror",
    "director": "Andrei Tarkovsky",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/729ba8bd7f066bab750d2fe963d37a77/AkLHyvTrDxSGVlvGaZdkHkuH9fSd0x_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/729ba8bd7f066bab750d2fe963d37a77/AkLHyvTrDxSGVlvGaZdkHkuH9fSd0x_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/729ba8bd7f066bab750d2fe963d37a77/AkLHyvTrDxSGVlvGaZdkHkuH9fSd0x_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/729ba8bd7f066bab750d2fe963d37a77/AkLHyvTrDxSGVlvGaZdkHkuH9fSd0x_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28894-mirror",
    "spineColor": "#24302c",
    "originalTitle": "Zerkalo",
    "titleZh": "镜子",
    "year": 1975,
    "country": "Soviet Union",
    "runtimeMinutes": 107,
    "colorMode": "Color / B&W",
    "synopsis": "Andrei Tarkovsky’s poetic, non-linear autobiographical reverie weaves childhood memories, dreams, and twentieth-century Russian history.",
    "languages": [
      "Russian"
    ],
    "specialFeatures": [
      "The Dream in the Mirror",
      "Islands: Georgy Rerberg",
      "Eduard Artemyev on MIRROR",
      "Alexander Misharin on MIRROR",
      "Andrei Tarkovsky on MIRROR",
      "Andrei Tarkovsky on “Nord Pas de Calais News”"
    ]
  },
  "film-28739": {
    "id": "film-28739",
    "criterionId": 28739,
    "kind": "film",
    "spineNumber": 894,
    "title": "The Piano Teacher",
    "director": "Michael Haneke",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/6031b23c68422785c1e741025aa72938/3fA9GCobtNQwoLcBIV6QUQbKZxEx3c_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/6031b23c68422785c1e741025aa72938/3fA9GCobtNQwoLcBIV6QUQbKZxEx3c_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/6031b23c68422785c1e741025aa72938/3fA9GCobtNQwoLcBIV6QUQbKZxEx3c_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/6031b23c68422785c1e741025aa72938/3fA9GCobtNQwoLcBIV6QUQbKZxEx3c_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28739-the-piano-teacher",
    "spineColor": "#2d232b",
    "originalTitle": "La pianiste",
    "titleZh": "钢琴教师",
    "year": 2001,
    "country": "France / Austria",
    "runtimeMinutes": 131,
    "colorMode": "Color",
    "synopsis": "Isabelle Huppert delivers an astonishing performance as a repressed Vienna conservatory professor in Michael Haneke’s Cannes Grand Prix winner.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Michael Haneke on THE PIANO TEACHER",
      "Isabelle Huppert on THE PIANO TEACHER",
      "Josh Brolin on THE PIANO TEACHER",
      "THE PIANO TEACHER Postsync Sessions"
    ]
  },
  "film-150": {
    "id": "film-150",
    "criterionId": 150,
    "kind": "film",
    "spineNumber": 140,
    "title": "8½",
    "director": "Federico Fellini",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/493b486a4800738de5b4a72bc82f5bf6/M927Tfj7NJo0gkNc16joRLIvwtnhaV_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/493b486a4800738de5b4a72bc82f5bf6/M927Tfj7NJo0gkNc16joRLIvwtnhaV_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/493b486a4800738de5b4a72bc82f5bf6/M927Tfj7NJo0gkNc16joRLIvwtnhaV_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/493b486a4800738de5b4a72bc82f5bf6/M927Tfj7NJo0gkNc16joRLIvwtnhaV_large.jpg",
    "officialUrl": "https://www.criterion.com/films/150-8-1-2",
    "spineColor": "#1d1e21",
    "titleZh": "八部半",
    "year": 1963,
    "country": "Italy / France",
    "runtimeMinutes": 138,
    "colorMode": "Black & White",
    "synopsis": "Marcello Mastroianni plays a blocked film director retreating into dreams, childhood memories, and fantasy in Federico Fellini’s visionary masterpiece.",
    "languages": [
      "Italian"
    ],
    "specialFeatures": [
      "Commentary: Tanya Zalcon, Gideon Bachmann, and Antonio Monda",
      "Terry Gilliam on 8½",
      "Fellini: A Director’s Notebook",
      "Barbara Steele: Memories of Fellini",
      "The Last Sequence",
      "Nino Rota: Between Cinema and Concert",
      "Sandra Milo on 8½",
      "Lina Wertmüller on 8½"
    ]
  },
  "film-612": {
    "id": "film-612",
    "criterionId": 612,
    "kind": "film",
    "spineNumber": 70,
    "title": "The Last Temptation of Christ",
    "director": "Martin Scorsese",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/e72cb0861039ef5bfdd83eacc957ac58/1AczZQpaiRXO7xuSX9ZuGi8dpti30Z_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/e72cb0861039ef5bfdd83eacc957ac58/1AczZQpaiRXO7xuSX9ZuGi8dpti30Z_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/e72cb0861039ef5bfdd83eacc957ac58/1AczZQpaiRXO7xuSX9ZuGi8dpti30Z_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/e72cb0861039ef5bfdd83eacc957ac58/1AczZQpaiRXO7xuSX9ZuGi8dpti30Z_large.jpg",
    "officialUrl": "https://www.criterion.com/films/612-the-last-temptation-of-christ",
    "spineColor": "#592820",
    "titleZh": "基督最后的诱惑",
    "year": 1988,
    "country": "United States",
    "runtimeMinutes": 163,
    "colorMode": "Color",
    "synopsis": "Willem Dafoe stars in Martin Scorsese’s impassioned adaptation of Nikos Kazantzakis’s novel exploring faith, doubt, and humanity.",
    "languages": [
      "English"
    ]
  },
  "film-741": {
    "id": "film-741",
    "criterionId": 741,
    "kind": "film",
    "spineNumber": 300,
    "title": "The Life Aquatic with Steve Zissou",
    "director": "Wes Anderson",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/8646e9b7f90aac6ecdc497983b2a36ea/X4RbhBOQxCP2Xx9pP8eKfjZv7X79qI_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/8646e9b7f90aac6ecdc497983b2a36ea/X4RbhBOQxCP2Xx9pP8eKfjZv7X79qI_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/8646e9b7f90aac6ecdc497983b2a36ea/X4RbhBOQxCP2Xx9pP8eKfjZv7X79qI_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/8646e9b7f90aac6ecdc497983b2a36ea/X4RbhBOQxCP2Xx9pP8eKfjZv7X79qI_large.jpg",
    "officialUrl": "https://www.criterion.com/films/741-the-life-aquatic-with-steve-zissou",
    "spineColor": "#1d5a7a",
    "titleZh": "水中生活",
    "year": 2004,
    "country": "United States",
    "runtimeMinutes": 119,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Bill Murray captains an eccentric oceanographic crew seeking revenge on a mythical jaguar shark in Wes Anderson’s whimsical nautical adventure.",
    "languages": [
      "English"
    ]
  },
  "film-1454": {
    "id": "film-1454",
    "criterionId": 1454,
    "kind": "film",
    "spineNumber": 522,
    "title": "Red Desert",
    "director": "Michelangelo Antonioni",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/f0698d10e7f1a77dd8e328a8ea94797f/Vd8Khg2Vd5KoE8hVxNrGs10PHkZAgZ_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/f0698d10e7f1a77dd8e328a8ea94797f/Vd8Khg2Vd5KoE8hVxNrGs10PHkZAgZ_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/f0698d10e7f1a77dd8e328a8ea94797f/Vd8Khg2Vd5KoE8hVxNrGs10PHkZAgZ_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/f0698d10e7f1a77dd8e328a8ea94797f/Vd8Khg2Vd5KoE8hVxNrGs10PHkZAgZ_large.jpg",
    "officialUrl": "https://www.criterion.com/films/1454-red-desert",
    "spineColor": "#7d352a",
    "originalTitle": "Il deserto rosso",
    "titleZh": "红色沙漠",
    "year": 1964,
    "country": "Italy / France",
    "runtimeMinutes": 117,
    "colorMode": "Color",
    "synopsis": "Michelangelo Antonioni’s first color feature paints industrial Ravenna in haunting expressionist hues around Monica Vitti’s fragile heroine.",
    "languages": [
      "Italian"
    ],
    "specialFeatures": [
      "Michelangelo Antonioni on RED DESERT",
      "Paul Schrader on RED DESERT",
      "Monica Vitti on RED DESERT",
      "Richard Peña on RED DESERT",
      "RED DESERT Dailies",
      "Gente del Po",
      "N.U."
    ]
  },
  "film-980": {
    "id": "film-980",
    "criterionId": 980,
    "kind": "film",
    "spineNumber": 516,
    "title": "Stagecoach",
    "director": "John Ford",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/c95af92bca3b979d3e7e4f251f010260/CsMBDL8lJ5CrZjyii2JVkG5nLIFDxc_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/c95af92bca3b979d3e7e4f251f010260/CsMBDL8lJ5CrZjyii2JVkG5nLIFDxc_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/c95af92bca3b979d3e7e4f251f010260/CsMBDL8lJ5CrZjyii2JVkG5nLIFDxc_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/c95af92bca3b979d3e7e4f251f010260/CsMBDL8lJ5CrZjyii2JVkG5nLIFDxc_large.jpg",
    "officialUrl": "https://www.criterion.com/films/980-stagecoach",
    "spineColor": "#453326",
    "titleZh": "关山飞渡",
    "year": 1939,
    "country": "United States",
    "runtimeMinutes": 96,
    "colorMode": "Black & White",
    "synopsis": "John Ford elevated the Western into timeless cinema with this tense Monument Valley journey uniting nine disparate travelers and John Wayne’s Ringo Kid.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Jim Kitses",
      "Kareem Abdul-Jabbar on STAGECOACH",
      "Michael Cunningham on STAGECOACH",
      "Screen Director’s Playhouse",
      "Peter Bogdanovich on STAGECOACH",
      "John Ford Home Movies",
      "True West",
      "The Stuntman of STAGECOACH"
    ]
  },
  "film-27619": {
    "id": "film-27619",
    "criterionId": 27619,
    "kind": "film",
    "spineNumber": 567,
    "title": "The Makioka Sisters",
    "director": "Kon Ichikawa",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/b37edc4b5c091dd4f2d4316d2f3801ee/BBVdxJnJ73hCcnGEiFOJWBJzg1qEKQ_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/b37edc4b5c091dd4f2d4316d2f3801ee/BBVdxJnJ73hCcnGEiFOJWBJzg1qEKQ_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/b37edc4b5c091dd4f2d4316d2f3801ee/BBVdxJnJ73hCcnGEiFOJWBJzg1qEKQ_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/b37edc4b5c091dd4f2d4316d2f3801ee/BBVdxJnJ73hCcnGEiFOJWBJzg1qEKQ_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27619-the-makioka-sisters",
    "spineColor": "#633845",
    "originalTitle": "Sasameyuki",
    "titleZh": "细雪",
    "year": 1983,
    "country": "Japan",
    "runtimeMinutes": 140,
    "colorMode": "Color",
    "synopsis": "Kon Ichikawa’s sumptuously photographed adaptation of Jun’ichiro Tanizaki’s novel follows four sisters of a declining Osaka merchant family on the eve of war.",
    "languages": [
      "Japanese"
    ]
  },
  "film-27561": {
    "id": "film-27561",
    "criterionId": 27561,
    "kind": "film",
    "spineNumber": 562,
    "title": "Blow Out",
    "director": "Brian De Palma",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/caad22922a50c784f749348ff20f886b/HSoTnpeX9dNMoVr7cuSwyc9b518AaO_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/caad22922a50c784f749348ff20f886b/HSoTnpeX9dNMoVr7cuSwyc9b518AaO_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/caad22922a50c784f749348ff20f886b/HSoTnpeX9dNMoVr7cuSwyc9b518AaO_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/caad22922a50c784f749348ff20f886b/HSoTnpeX9dNMoVr7cuSwyc9b518AaO_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27561-blow-out",
    "spineColor": "#7c1e24",
    "titleZh": "凶线",
    "year": 1981,
    "country": "United States",
    "runtimeMinutes": 108,
    "colorMode": "Color",
    "synopsis": "John Travolta stars as a movie sound-effects man who accidentally records audio evidence of a political assassination in Brian De Palma’s thriller.",
    "languages": [
      "English"
    ]
  },
  "film-27816": {
    "id": "film-27816",
    "criterionId": 27816,
    "kind": "film",
    "spineNumber": 581,
    "title": "Les cousins",
    "director": "Claude Chabrol",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/56ba3e5cf5c30c4ca37d11dbc92db30c/TIrcSypBNof95PXcIsPiciN0HD59y4_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/56ba3e5cf5c30c4ca37d11dbc92db30c/TIrcSypBNof95PXcIsPiciN0HD59y4_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/56ba3e5cf5c30c4ca37d11dbc92db30c/TIrcSypBNof95PXcIsPiciN0HD59y4_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/56ba3e5cf5c30c4ca37d11dbc92db30c/TIrcSypBNof95PXcIsPiciN0HD59y4_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27816-les-cousins",
    "spineColor": "#282b33",
    "titleZh": "表兄弟",
    "year": 1959,
    "country": "France",
    "runtimeMinutes": 110,
    "colorMode": "Black & White",
    "synopsis": "A studious provincial law student moves in with his decadent Parisian cousin in Claude Chabrol’s biting early French New Wave drama.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Commentary: Adrian Martin"
    ]
  },
  "boxset-2648": {
    "id": "boxset-2648",
    "criterionId": 2648,
    "kind": "boxset",
    "spineNumber": 1000,
    "title": "Godzilla: The Showa-Era Films, 1954–1975",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1953-0d1595bafe2ba6d32c5f5e1bc6215555/bG4INWRMocURqMHZl7ZgyVgw1O47Tx_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1953-0d1595bafe2ba6d32c5f5e1bc6215555/bG4INWRMocURqMHZl7ZgyVgw1O47Tx_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1953-0d1595bafe2ba6d32c5f5e1bc6215555/bG4INWRMocURqMHZl7ZgyVgw1O47Tx_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1953-0d1595bafe2ba6d32c5f5e1bc6215555/bG4INWRMocURqMHZl7ZgyVgw1O47Tx_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/2648-godzilla-the-showa-era-films-1954-1975",
    "spineColor": "#1d3d32",
    "titleZh": "哥斯拉昭和时代全集（1954-1975）",
    "year": "1954–1975",
    "country": "Japan",
    "colorMode": "Color / B&W",
    "synopsis": "All fifteen iconic Showa-era Toho kaiju films starring the King of the Monsters, from Ishiro Honda’s somber 1954 original onward.",
    "includedFilms": [
      {
        "title": "Godzilla",
        "titleZh": "哥斯拉",
        "year": 1954,
        "director": "Ishiro Honda"
      },
      {
        "title": "Godzilla Raids Again",
        "titleZh": "哥斯拉的逆袭",
        "year": 1955,
        "director": "Motoyoshi Oda"
      },
      {
        "title": "King Kong vs. Godzilla",
        "titleZh": "金刚大战哥斯拉",
        "year": 1962,
        "director": "Ishiro Honda"
      },
      {
        "title": "Mothra vs. Godzilla",
        "titleZh": "魔斯拉对哥斯拉",
        "year": 1964,
        "director": "Ishiro Honda"
      },
      {
        "title": "Ghidorah, the Three-Headed Monster",
        "titleZh": "三大怪兽 地球最大决战",
        "year": 1964,
        "director": "Ishiro Honda"
      },
      {
        "title": "Invasion of Astro-Monster",
        "titleZh": "怪兽大战争",
        "year": 1965,
        "director": "Ishiro Honda"
      },
      {
        "title": "Ebirah, Horror of the Deep",
        "titleZh": "哥斯拉·伊比拉·魔斯拉 南海大决斗",
        "year": 1966,
        "director": "Jun Fukuda"
      },
      {
        "title": "Son of Godzilla",
        "titleZh": "怪兽岛的决战 哥斯拉之子",
        "year": 1967,
        "director": "Jun Fukuda"
      },
      {
        "title": "Destroy All Monsters",
        "titleZh": "怪兽总进击",
        "year": 1968,
        "director": "Ishiro Honda"
      },
      {
        "title": "All Monsters Attack",
        "titleZh": "全体怪兽大进击",
        "year": 1969,
        "director": "Ishiro Honda"
      },
      {
        "title": "Godzilla vs. Hedorah",
        "titleZh": "哥斯拉对黑多拉",
        "year": 1971,
        "director": "Yoshimitsu Banno"
      },
      {
        "title": "Godzilla vs. Gigan",
        "titleZh": "地球攻击命令 哥斯拉对盖刚",
        "year": 1972,
        "director": "Jun Fukuda"
      },
      {
        "title": "Godzilla vs. Megalon",
        "titleZh": "哥斯拉对美加洛",
        "year": 1973,
        "director": "Jun Fukuda"
      },
      {
        "title": "Godzilla vs. Mechagodzilla",
        "titleZh": "哥斯拉对机械哥斯拉",
        "year": 1974,
        "director": "Jun Fukuda"
      },
      {
        "title": "Terror of Mechagodzilla",
        "titleZh": "机械哥斯拉的逆袭",
        "year": 1975,
        "director": "Ishiro Honda"
      }
    ]
  },
  "film-27982": {
    "id": "film-27982",
    "criterionId": 27982,
    "kind": "film",
    "spineNumber": 659,
    "title": "Life Is Sweet",
    "director": "Mike Leigh",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/9ada9f93f1489b9d6c049fe18469e34f/2QZP6Njl60900wz5kIoDZ4z1OKKgaq_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/9ada9f93f1489b9d6c049fe18469e34f/2QZP6Njl60900wz5kIoDZ4z1OKKgaq_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/9ada9f93f1489b9d6c049fe18469e34f/2QZP6Njl60900wz5kIoDZ4z1OKKgaq_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/9ada9f93f1489b9d6c049fe18469e34f/2QZP6Njl60900wz5kIoDZ4z1OKKgaq_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27982-life-is-sweet",
    "spineColor": "#70422b",
    "titleZh": "生活是甜蜜的",
    "year": 1990,
    "country": "United Kingdom",
    "runtimeMinutes": 103,
    "colorMode": "Color",
    "synopsis": "Mike Leigh’s warm, incisive North London family comedy-drama celebrates working-class eccentricity, resilience, and devotion.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Mike Leigh"
    ]
  },
  "film-28111": {
    "id": "film-28111",
    "criterionId": 28111,
    "kind": "film",
    "spineNumber": 678,
    "title": "La notte",
    "director": "Michelangelo Antonioni",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/1bbf4ac37c8637e832706826717cfb58/j8kye88ZxeKVhkU8YRBocTvZSvLHXB_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/1bbf4ac37c8637e832706826717cfb58/j8kye88ZxeKVhkU8YRBocTvZSvLHXB_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/1bbf4ac37c8637e832706826717cfb58/j8kye88ZxeKVhkU8YRBocTvZSvLHXB_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/1bbf4ac37c8637e832706826717cfb58/j8kye88ZxeKVhkU8YRBocTvZSvLHXB_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28111-la-notte",
    "spineColor": "#1b1d22",
    "titleZh": "夜",
    "year": 1961,
    "country": "Italy / France",
    "runtimeMinutes": 122,
    "colorMode": "Black & White",
    "synopsis": "Across one restless afternoon and lavish Milanese night, a novelist and his wife confront the quiet unraveling of their marriage.",
    "languages": [
      "Italian"
    ],
    "specialFeatures": [
      "Sofia Coppola on LA NOTTE",
      "Adriano Aprà and Carlo di Carlo on LA NOTTE",
      "Giuliana Bruno on LA NOTTE"
    ]
  },
  "film-28551": {
    "id": "film-28551",
    "criterionId": 28551,
    "kind": "film",
    "spineNumber": 704,
    "title": "Riot in Cell Block 11",
    "director": "Don Siegel",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/1fff3ac634ee3a07e07e071a03276f29/aYkEYStkCF5KUvvjpd3gN3fn5XYZP6_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/1fff3ac634ee3a07e07e071a03276f29/aYkEYStkCF5KUvvjpd3gN3fn5XYZP6_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/1fff3ac634ee3a07e07e071a03276f29/aYkEYStkCF5KUvvjpd3gN3fn5XYZP6_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/1fff3ac634ee3a07e07e071a03276f29/aYkEYStkCF5KUvvjpd3gN3fn5XYZP6_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28551-riot-in-cell-block-11",
    "spineColor": "#2f2f30",
    "titleZh": "11号牢房暴动",
    "year": 1954,
    "country": "United States",
    "runtimeMinutes": 80,
    "colorMode": "Black & White",
    "synopsis": "Shot on location at Folsom Prison, Don Siegel’s hard-hitting drama follows a principled inmate leading a revolt for humane conditions.",
    "languages": [
      "English"
    ]
  },
  "film-27979": {
    "id": "film-27979",
    "criterionId": 27979,
    "kind": "film",
    "spineNumber": 755,
    "title": "Le silence de la mer",
    "director": "Jean-Pierre Melville",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/c9235dbacc50bc3cf4c86d4f149de767/7rYBIqpqABaCIrwdwLXnNEBiq1O62e_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/c9235dbacc50bc3cf4c86d4f149de767/7rYBIqpqABaCIrwdwLXnNEBiq1O62e_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/c9235dbacc50bc3cf4c86d4f149de767/7rYBIqpqABaCIrwdwLXnNEBiq1O62e_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/c9235dbacc50bc3cf4c86d4f149de767/7rYBIqpqABaCIrwdwLXnNEBiq1O62e_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27979-le-silence-de-la-mer",
    "spineColor": "#22303c",
    "titleZh": "海的沉默",
    "year": 1949,
    "country": "France",
    "runtimeMinutes": 88,
    "colorMode": "Black & White",
    "synopsis": "Jean-Pierre Melville’s luminous debut depicts a cultured German officer billeted in a quiet French household where his hosts resist through utter silence.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Melville Steps Out of the Shadows",
      "Ginette Vincendeau on LE SILENCE DE LA MER",
      "“Cinépanorama”: Jean-Pierre Melville, 1959",
      "24 Hours in the Life of a Clown"
    ]
  },
  "film-345": {
    "id": "film-345",
    "criterionId": 345,
    "kind": "film",
    "spineNumber": 76,
    "title": "Brief Encounter",
    "director": "David Lean",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/b1934b4748475590262b938b9cfc3c4a/w7dChuHNMJFqP6lR0le67x1rix4DQu_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/b1934b4748475590262b938b9cfc3c4a/w7dChuHNMJFqP6lR0le67x1rix4DQu_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/b1934b4748475590262b938b9cfc3c4a/w7dChuHNMJFqP6lR0le67x1rix4DQu_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/b1934b4748475590262b938b9cfc3c4a/w7dChuHNMJFqP6lR0le67x1rix4DQu_large.jpg",
    "officialUrl": "https://www.criterion.com/films/345-brief-encounter",
    "spineColor": "#2a2d36",
    "titleZh": "相见恨晚",
    "year": 1945,
    "country": "United Kingdom",
    "runtimeMinutes": 86,
    "colorMode": "Black & White",
    "synopsis": "Two married strangers meet by chance in a railway station refreshment room and fall into a poignant, impossible love affair.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Bruce Eder",
      "Greta Gerwig on BRIEF ENCOUNTER",
      "Barry Day on BRIEF ENCOUNTER",
      "David Lean: A Self Portrait",
      "Alan Cumming on BRIEF ENCOUNTER",
      "Queersighted: Stage to Screen"
    ]
  },
  "boxset-89": {
    "id": "boxset-89",
    "criterionId": 89,
    "kind": "boxset",
    "spineNumber": 208,
    "title": "A Film Trilogy by Ingmar Bergman",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1938-86e4176cc4262e3524935d83d5870456/4hx4crqXk77qBf3SJxMwbw6Mz2sDUg_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1938-86e4176cc4262e3524935d83d5870456/4hx4crqXk77qBf3SJxMwbw6Mz2sDUg_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1938-86e4176cc4262e3524935d83d5870456/4hx4crqXk77qBf3SJxMwbw6Mz2sDUg_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1938-86e4176cc4262e3524935d83d5870456/4hx4crqXk77qBf3SJxMwbw6Mz2sDUg_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/89-a-film-trilogy-by-ingmar-bergman",
    "spineColor": "#23252a",
    "titleZh": "英格玛·伯格曼室内三部曲",
    "year": "1961–1963",
    "country": "Sweden",
    "colorMode": "Black & White",
    "synopsis": "Ingmar Bergman’s stark chamber trilogy examining faith and human isolation: Through a Glass Darkly, Winter Light, and The Silence.",
    "includedFilms": [
      {
        "title": "Through a Glass Darkly",
        "titleZh": "犹在镜中",
        "year": 1961,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Winter Light",
        "titleZh": "冬日之光",
        "year": 1963,
        "director": "Ingmar Bergman"
      },
      {
        "title": "The Silence",
        "titleZh": "沉默",
        "year": 1963,
        "director": "Ingmar Bergman"
      }
    ]
  },
  "film-20987": {
    "id": "film-20987",
    "criterionId": 20987,
    "kind": "film",
    "spineNumber": 496,
    "title": "Che",
    "director": "Steven Soderbergh",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/4c9d05c3a4e297288956d667b30332c7/hCINFPsLgP4ggTVxwTci7CxtXIy8Y8_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/4c9d05c3a4e297288956d667b30332c7/hCINFPsLgP4ggTVxwTci7CxtXIy8Y8_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/4c9d05c3a4e297288956d667b30332c7/hCINFPsLgP4ggTVxwTci7CxtXIy8Y8_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/4c9d05c3a4e297288956d667b30332c7/hCINFPsLgP4ggTVxwTci7CxtXIy8Y8_large.jpg",
    "officialUrl": "https://www.criterion.com/films/20987-che",
    "spineColor": "#2f402c",
    "titleZh": "切·格瓦拉",
    "year": 2008,
    "country": "United States / France / Spain",
    "runtimeMinutes": 257,
    "colorMode": "Color",
    "synopsis": "Benicio del Toro portrays Ernesto “Che” Guevara across Steven Soderbergh’s immersive two-part chronicle of revolution in Cuba and Bolivia.",
    "originalTitle": "Il était une fois... « Les parapluies de Cherbourg »",
    "languages": [
      "French"
    ]
  },
  "boxset-6344": {
    "id": "boxset-6344",
    "criterionId": 6344,
    "kind": "boxset",
    "spineNumber": 1168,
    "title": "Lars von Trier’s Europe Trilogy",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/2011-56152184b016c544d3f61f96fcef75fe/Zj0fvEob29WzDReklwonasnoK0piqt_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/2011-56152184b016c544d3f61f96fcef75fe/Zj0fvEob29WzDReklwonasnoK0piqt_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/2011-56152184b016c544d3f61f96fcef75fe/Zj0fvEob29WzDReklwonasnoK0piqt_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/2011-56152184b016c544d3f61f96fcef75fe/Zj0fvEob29WzDReklwonasnoK0piqt_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/6344-lars-von-trier-s-europe-trilogy",
    "spineColor": "#1e2733",
    "titleZh": "拉斯·冯·提尔欧洲三部曲",
    "year": "1984–1991",
    "country": "Denmark",
    "colorMode": "Color / B&W",
    "synopsis": "Lars von Trier’s dazzling early formalist trilogy: The Element of Crime, Epidemic, and Europa.",
    "includedFilms": [
      {
        "title": "The Element of Crime",
        "titleZh": "犯罪元素",
        "year": 1984,
        "director": "Lars von Trier"
      },
      {
        "title": "Epidemic",
        "titleZh": "瘟疫",
        "year": 1987,
        "director": "Lars von Trier"
      },
      {
        "title": "Europa",
        "titleZh": "欧洲特快车",
        "year": 1991,
        "director": "Lars von Trier"
      }
    ]
  },
  "film-28038": {
    "id": "film-28038",
    "criterionId": 28038,
    "kind": "film",
    "spineNumber": 747,
    "title": "Fellini Satyricon",
    "director": "Federico Fellini",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/5bfb8f50a8f10a477fe1334e429bb9c8/ZYdY4RUkgzLMqIbm8UH4x9nyZUE8GP_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/5bfb8f50a8f10a477fe1334e429bb9c8/ZYdY4RUkgzLMqIbm8UH4x9nyZUE8GP_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/5bfb8f50a8f10a477fe1334e429bb9c8/ZYdY4RUkgzLMqIbm8UH4x9nyZUE8GP_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/5bfb8f50a8f10a477fe1334e429bb9c8/ZYdY4RUkgzLMqIbm8UH4x9nyZUE8GP_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28038-fellini-satyricon",
    "spineColor": "#6e3824",
    "titleZh": "爱情神话",
    "year": 1969,
    "country": "Italy / France",
    "runtimeMinutes": 129,
    "colorMode": "Color",
    "synopsis": "Federico Fellini transforms Petronius’s fragmented ancient text into a hallucinatory, decadent pageant of imperial Rome.",
    "originalTitle": "Fellini – satyricon",
    "languages": [
      "Italian"
    ]
  },
  "film-165": {
    "id": "film-165",
    "criterionId": 165,
    "kind": "film",
    "spineNumber": 2,
    "title": "Seven Samurai",
    "director": "Akira Kurosawa",
    "formats": [
      {
        "format": "4K UHD + Blu-ray",
        "discs": 3,
        "srp": "$59.95"
      },
      {
        "format": "Blu-ray",
        "discs": 2,
        "srp": "$49.95"
      },
      {
        "format": "DVD",
        "discs": 3,
        "srp": "$39.95"
      }
    ],
    "primaryFormat": "4K UHD + Blu-ray",
    "caseThickness": "triple-17mm",
    "posterUrl": "https://images.criterion.com/films/9d76c0395d994bbb7f9d6f7573796046/cThjxLEYjspgZR4c4TW7itGGxqawj8_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/9d76c0395d994bbb7f9d6f7573796046/cThjxLEYjspgZR4c4TW7itGGxqawj8_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/9d76c0395d994bbb7f9d6f7573796046/cThjxLEYjspgZR4c4TW7itGGxqawj8_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/9d76c0395d994bbb7f9d6f7573796046/cThjxLEYjspgZR4c4TW7itGGxqawj8_large.jpg",
    "officialUrl": "https://www.criterion.com/films/165-seven-samurai",
    "synopsis": "One of the most thrilling movie epics of all time, Seven Samurai (Shichinin no samurai) tells the story of a sixteenth-century village whose desperate inhabitants hire the eponymous warriors to protect them from invading bandits.",
    "spineColor": "#1d1f23",
    "originalTitle": "Shichinin no samurai",
    "titleZh": "七武士",
    "year": 1954,
    "country": "Japan",
    "runtimeMinutes": 207,
    "colorMode": "Black & White",
    "aspectRatio": "1.37:1 (4K UHD), 1.33:1 (Blu-ray and DVD)",
    "languages": [
      "Japanese"
    ],
    "supportStillUrl": "https://images.criterion.com/product_images/2141-7a10dd533ccf971b998dbfca4158b2ca/oapqgP1oLt3PPLv7OJPCEEPvRFtt7p_original.jpg",
    "coverArtist": "Neil Kellerhouse",
    "spineAccentColor": "#d6c38d",
    "specialFeatures": [
      "Commentary: David Desser, Joan Mellen, Stephen Prince, Tony Rayns, and Donald Richie",
      "Commentary: Michael Jeck",
      "SEVEN SAMURAI: Origins and Influences",
      "John Turturro on SEVEN SAMURAI",
      "Kareem Abdul-Jabbar on SEVEN SAMURAI",
      "SEVEN SAMURAI Teaser Trailer",
      "SEVEN SAMURAI Trailer 2",
      "SEVEN SAMURAI Trailer 3"
    ]
  },
  "film-543": {
    "id": "film-543",
    "criterionId": 543,
    "kind": "film",
    "spineNumber": 24,
    "title": "High and Low",
    "director": "Akira Kurosawa",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/e65763e6d1d83a962ab19a408bfda6eb/jl9963uFAEon5uv5zfWBbGjunRKJ7h_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/e65763e6d1d83a962ab19a408bfda6eb/jl9963uFAEon5uv5zfWBbGjunRKJ7h_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/e65763e6d1d83a962ab19a408bfda6eb/jl9963uFAEon5uv5zfWBbGjunRKJ7h_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/e65763e6d1d83a962ab19a408bfda6eb/jl9963uFAEon5uv5zfWBbGjunRKJ7h_large.jpg",
    "officialUrl": "https://www.criterion.com/films/543-high-and-low",
    "spineColor": "#20242b",
    "originalTitle": "Tengoku to jigoku",
    "titleZh": "天国与地狱",
    "year": 1963,
    "country": "Japan",
    "runtimeMinutes": 143,
    "colorMode": "Black & White",
    "synopsis": "Toshiro Mifune plays a Yokohama shoe executive facing moral ruin when a kidnapper mistakenly abducts his chauffeur’s son in Akira Kurosawa’s masterly procedural.",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "Commentary: Stephen Prince",
      "Spotlight on Japanese Noir",
      "Toshiro Mifune, 1981",
      "Tsutomu Yamazaki on HIGH AND LOW",
      "Karyn Kusama on HIGH AND LOW",
      "Michael Cera on HIGH AND LOW",
      "HIGH AND LOW Teaser Trailer",
      "HIGH AND LOW U.S. Trailer"
    ]
  },
  "film-594": {
    "id": "film-594",
    "criterionId": 594,
    "kind": "film",
    "spineNumber": 450,
    "title": "Bottle Rocket",
    "director": "Wes Anderson",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/35f9d445a3a2f956d2b62743d96b70a8/aCk80wNJpXkp5LtyMGF6tRFGmw12nI_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/35f9d445a3a2f956d2b62743d96b70a8/aCk80wNJpXkp5LtyMGF6tRFGmw12nI_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/35f9d445a3a2f956d2b62743d96b70a8/aCk80wNJpXkp5LtyMGF6tRFGmw12nI_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/35f9d445a3a2f956d2b62743d96b70a8/aCk80wNJpXkp5LtyMGF6tRFGmw12nI_large.jpg",
    "officialUrl": "https://www.criterion.com/films/594-bottle-rocket",
    "spineColor": "#876329",
    "titleZh": "瓶装火箭",
    "year": 1996,
    "country": "United States",
    "runtimeMinutes": 91,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Wes Anderson’s charming Texas debut follows three earnest, inept friends attempting to launch a life of crime.",
    "languages": [
      "English"
    ]
  },
  "film-28024": {
    "id": "film-28024",
    "criterionId": 28024,
    "kind": "film",
    "spineNumber": 691,
    "title": "Thief",
    "director": "Michael Mann",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/f38ee2eab760f42d9535114696e765f5/1DiSORXIcOVIFENltHMKNO5vilq2gx_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/f38ee2eab760f42d9535114696e765f5/1DiSORXIcOVIFENltHMKNO5vilq2gx_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/f38ee2eab760f42d9535114696e765f5/1DiSORXIcOVIFENltHMKNO5vilq2gx_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/f38ee2eab760f42d9535114696e765f5/1DiSORXIcOVIFENltHMKNO5vilq2gx_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28024-thief",
    "spineColor": "#192536",
    "titleZh": "大盗",
    "year": 1981,
    "country": "United States",
    "runtimeMinutes": 123,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "James Caan stars as a master safecracker seeking one final score in Michael Mann’s sleek neon-lit Chicago crime debut.",
    "languages": [
      "English"
    ]
  },
  "film-28879": {
    "id": "film-28879",
    "criterionId": 28879,
    "kind": "film",
    "spineNumber": 1125,
    "title": "The Funeral",
    "director": "Juzo Itami",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/f8d4fb428c7045d50f983265957c8f81/Si0vJEBz7rk3zrrnG6AWmpR8jRBqWc_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/f8d4fb428c7045d50f983265957c8f81/Si0vJEBz7rk3zrrnG6AWmpR8jRBqWc_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/f8d4fb428c7045d50f983265957c8f81/Si0vJEBz7rk3zrrnG6AWmpR8jRBqWc_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/f8d4fb428c7045d50f983265957c8f81/Si0vJEBz7rk3zrrnG6AWmpR8jRBqWc_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28879-the-funeral",
    "spineColor": "#2d322e",
    "originalTitle": "Ososhiki",
    "titleZh": "葬礼",
    "year": 1984,
    "country": "Japan",
    "runtimeMinutes": 124,
    "colorMode": "Color",
    "synopsis": "Juzo Itami’s wry, affectionate directorial debut observes a modern Tokyo couple fumbling through the elaborate rituals of a traditional three-day funeral.",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "Creative Marriages: Juzo Itami & Nobuko Miyamoto"
    ]
  },
  "film-29567": {
    "id": "film-29567",
    "criterionId": 29567,
    "kind": "film",
    "spineNumber": 963,
    "title": "To Sleep with Anger",
    "director": "Charles Burnett",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/a9eddcb66dd21abdced90ddc76aeca6c/46yurEoaBasJdHdF47DqXpPZtCQZPf_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/a9eddcb66dd21abdced90ddc76aeca6c/46yurEoaBasJdHdF47DqXpPZtCQZPf_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/a9eddcb66dd21abdced90ddc76aeca6c/46yurEoaBasJdHdF47DqXpPZtCQZPf_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/a9eddcb66dd21abdced90ddc76aeca6c/46yurEoaBasJdHdF47DqXpPZtCQZPf_large.jpg",
    "officialUrl": "https://www.criterion.com/films/29567-to-sleep-with-anger",
    "spineColor": "#573226",
    "titleZh": "带着怒火入睡",
    "year": 1990,
    "country": "United States",
    "runtimeMinutes": 102,
    "colorMode": "Color",
    "synopsis": "Danny Glover gives a mesmerizing performance as a mysterious Southern drifter whose arrival unsettles a middle-class Black family in Los Angeles.",
    "languages": [
      "English"
    ]
  },
  "film-32158": {
    "id": "film-32158",
    "criterionId": 32158,
    "kind": "film",
    "spineNumber": 1121,
    "title": "Eyimofe (This Is My Desire)",
    "director": "Arie Esiri and Chuko Esiri",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/dd2d3225ad2fb3a1df181de9320a8d0e/uTrhJxEvZeosCyfh0AdvsMrG9PZBZM_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/dd2d3225ad2fb3a1df181de9320a8d0e/uTrhJxEvZeosCyfh0AdvsMrG9PZBZM_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/dd2d3225ad2fb3a1df181de9320a8d0e/uTrhJxEvZeosCyfh0AdvsMrG9PZBZM_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/dd2d3225ad2fb3a1df181de9320a8d0e/uTrhJxEvZeosCyfh0AdvsMrG9PZBZM_large.jpg",
    "officialUrl": "https://www.criterion.com/films/32158-eyimofe-this-is-my-desire",
    "spineColor": "#33473c",
    "titleZh": "这就是我的愿望",
    "year": 2020,
    "country": "Nigeria",
    "runtimeMinutes": 116,
    "colorMode": "Color",
    "synopsis": "Twin brothers Arie and Chuko Esiri follow a factory technician and a hairdresser striving to build new lives abroad from bustling Lagos.",
    "originalTitle": "Eyimofe",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Arie and Chuko Esiri on EYIMOFE",
      "Melissa O. Adeyemo on EYIMOFE",
      "EYIMOFE Deleted Scenes",
      "Goose",
      "Besida",
      "Because Men in Silk Shirts on Lagos Nights"
    ]
  },
  "film-29103": {
    "id": "film-29103",
    "criterionId": 29103,
    "kind": "film",
    "spineNumber": 871,
    "title": "Dheepan",
    "director": "Jacques Audiard",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/8d1c34bd6af4fa432ec28aebc0ad55d6/FMt4h5XnG7oyewPgkLZPxdrXDUPq0v_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/8d1c34bd6af4fa432ec28aebc0ad55d6/FMt4h5XnG7oyewPgkLZPxdrXDUPq0v_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/8d1c34bd6af4fa432ec28aebc0ad55d6/FMt4h5XnG7oyewPgkLZPxdrXDUPq0v_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/8d1c34bd6af4fa432ec28aebc0ad55d6/FMt4h5XnG7oyewPgkLZPxdrXDUPq0v_large.jpg",
    "officialUrl": "https://www.criterion.com/films/29103-dheepan",
    "spineColor": "#2a3542",
    "titleZh": "流浪的迪潘",
    "year": 2015,
    "country": "France",
    "runtimeMinutes": 115,
    "colorMode": "Color",
    "synopsis": "Three Sri Lankan refugees pose as a family to gain asylum in France, only to find fresh violence in a rough Parisian housing estate.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Commentary: Jacques Audiard and Noé Debré",
      "Jacques Audiard on DHEEPAN",
      "Antonythasan Jesuthasan on DHEEPAN",
      "DHEEPAN: Deleted Scenes"
    ]
  },
  "film-28788": {
    "id": "film-28788",
    "criterionId": 28788,
    "kind": "film",
    "spineNumber": 781,
    "title": "In Cold Blood",
    "director": "Richard Brooks",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/84453cd1ed9f26281b85c9107c581dab/MrHiNDPFLEUfmHzonSauKOw4DVjDEe_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/84453cd1ed9f26281b85c9107c581dab/MrHiNDPFLEUfmHzonSauKOw4DVjDEe_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/84453cd1ed9f26281b85c9107c581dab/MrHiNDPFLEUfmHzonSauKOw4DVjDEe_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/84453cd1ed9f26281b85c9107c581dab/MrHiNDPFLEUfmHzonSauKOw4DVjDEe_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28788-in-cold-blood",
    "spineColor": "#1e2024",
    "titleZh": "冷血",
    "year": 1967,
    "country": "United States",
    "runtimeMinutes": 134,
    "colorMode": "Black & White",
    "synopsis": "Richard Brooks’s stark, documentary-styled adaptation of Truman Capote’s nonfiction classic examines the murder of a Kansas farm family.",
    "languages": [
      "English"
    ]
  },
  "film-32355": {
    "id": "film-32355",
    "criterionId": 32355,
    "kind": "film",
    "spineNumber": 1135,
    "title": "Devil in a Blue Dress",
    "director": "Carl Franklin",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/441f15951d11737dd6ecd2e90164eb65/FnKPiHfC7guNUdSNI2R8K2z5yFt3Os_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/441f15951d11737dd6ecd2e90164eb65/FnKPiHfC7guNUdSNI2R8K2z5yFt3Os_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/441f15951d11737dd6ecd2e90164eb65/FnKPiHfC7guNUdSNI2R8K2z5yFt3Os_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/441f15951d11737dd6ecd2e90164eb65/FnKPiHfC7guNUdSNI2R8K2z5yFt3Os_large.jpg",
    "officialUrl": "https://www.criterion.com/films/32355-devil-in-a-blue-dress",
    "spineColor": "#1e3654",
    "titleZh": "蓝衣魔鬼",
    "year": 1995,
    "country": "United States",
    "runtimeMinutes": 102,
    "colorMode": "Color",
    "synopsis": "Denzel Washington stars as Easy Rawlins, a World War II veteran hired to find a missing woman in richly evoked 1948 Los Angeles.",
    "languages": [
      "English"
    ]
  },
  "film-880": {
    "id": "film-880",
    "criterionId": 880,
    "kind": "film",
    "spineNumber": null,
    "title": "Wooden Crosses",
    "director": "Raymond Bernard",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/119cf6abd03957cb617d43f1ba762223/dgadXeBrbXuAf3cGdp9lrLVymRuiSd_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/119cf6abd03957cb617d43f1ba762223/dgadXeBrbXuAf3cGdp9lrLVymRuiSd_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/119cf6abd03957cb617d43f1ba762223/dgadXeBrbXuAf3cGdp9lrLVymRuiSd_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/119cf6abd03957cb617d43f1ba762223/dgadXeBrbXuAf3cGdp9lrLVymRuiSd_large.jpg",
    "officialUrl": "https://www.criterion.com/films/880-wooden-crosses",
    "spineColor": "#2c2b29",
    "originalTitle": "Les croix de bois",
    "titleZh": "木十字架",
    "year": 1932,
    "country": "France",
    "runtimeMinutes": 115,
    "colorMode": "Black & White",
    "synopsis": "Raymond Bernard’s devastating World War I masterpiece follows an idealistic law student and his comrades through the trenches of the Western Front.",
    "languages": [
      "French"
    ]
  },
  "film-561": {
    "id": "film-561",
    "criterionId": 561,
    "kind": "film",
    "spineNumber": 1063,
    "title": "The Ascent",
    "director": "Larisa Shepitko",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/0f3694509c49a8cffc7fffc44da41395/iR5TtaldgQWaNA1qhEduedUroBNOGA_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/0f3694509c49a8cffc7fffc44da41395/iR5TtaldgQWaNA1qhEduedUroBNOGA_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/0f3694509c49a8cffc7fffc44da41395/iR5TtaldgQWaNA1qhEduedUroBNOGA_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/0f3694509c49a8cffc7fffc44da41395/iR5TtaldgQWaNA1qhEduedUroBNOGA_large.jpg",
    "officialUrl": "https://www.criterion.com/films/561-the-ascent",
    "spineColor": "#24282d",
    "originalTitle": "Voskhozhdeniye",
    "titleZh": "上升",
    "year": 1977,
    "country": "Soviet Union",
    "runtimeMinutes": 109,
    "colorMode": "Black & White",
    "synopsis": "Two Soviet partisans trek across the frozen Belarusian winter in search of food, confronting moral choice and spiritual sacrifice.",
    "languages": [
      "Russian"
    ],
    "specialFeatures": [
      "Spotlight on Larisa Shepitko",
      "More than Love",
      "Islands",
      "Talks with Larisa",
      "Larisa",
      "The Homeland of Electricity",
      "Lyudmila Polyakova on THE ASCENT",
      "Anton Klimov on THE ASCENT"
    ]
  },
  "film-28609": {
    "id": "film-28609",
    "criterionId": 28609,
    "kind": "film",
    "spineNumber": 738,
    "title": "Tootsie",
    "director": "Sydney Pollack",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/d5530513d003c807cf920945a9f9f6c8/5pQrCXHyWHzLVi2bDKoFTrkSdmachK_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/d5530513d003c807cf920945a9f9f6c8/5pQrCXHyWHzLVi2bDKoFTrkSdmachK_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/d5530513d003c807cf920945a9f9f6c8/5pQrCXHyWHzLVi2bDKoFTrkSdmachK_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/d5530513d003c807cf920945a9f9f6c8/5pQrCXHyWHzLVi2bDKoFTrkSdmachK_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28609-tootsie",
    "spineColor": "#8c2b27",
    "titleZh": "窈窕淑男",
    "year": 1982,
    "country": "United States",
    "runtimeMinutes": 116,
    "colorMode": "Color",
    "synopsis": "Dustin Hoffman stars as an out-of-work perfectionist actor who disguises himself as a woman to land a soap-opera role and unexpectedly transforms his life.",
    "languages": [
      "English"
    ]
  },
  "film-547": {
    "id": "film-547",
    "criterionId": 547,
    "kind": "film",
    "spineNumber": 146,
    "title": "The Cranes Are Flying",
    "director": "Mikhail Kalatozov",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/e87eff9c02985c2c9ef62bc1c6bf2a08/fesyes8PQ2wqRP4jciUR30i4lvbFbA_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/e87eff9c02985c2c9ef62bc1c6bf2a08/fesyes8PQ2wqRP4jciUR30i4lvbFbA_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/e87eff9c02985c2c9ef62bc1c6bf2a08/fesyes8PQ2wqRP4jciUR30i4lvbFbA_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/e87eff9c02985c2c9ef62bc1c6bf2a08/fesyes8PQ2wqRP4jciUR30i4lvbFbA_large.jpg",
    "officialUrl": "https://www.criterion.com/films/547-the-cranes-are-flying",
    "spineColor": "#222933",
    "originalTitle": "Letyat zhuravli",
    "titleZh": "雁南飞",
    "year": 1957,
    "country": "Soviet Union",
    "runtimeMinutes": 95,
    "colorMode": "Black & White",
    "synopsis": "Mikhail Kalatozov’s Palme d’Or winner pairs rapturous camera choreography with a heartbreaking love story torn apart by World War II.",
    "languages": [
      "Russian"
    ],
    "specialFeatures": [
      "Ian Christie on THE CRANES ARE FLYING",
      "Mikhail Kalatozov",
      "The Road to Cannes",
      "Portrait of Sergei Urusevsky",
      "Julie Taymor on THE CRANES ARE FLYING",
      "Hurricane Kalatozov"
    ]
  },
  "film-27969": {
    "id": "film-27969",
    "criterionId": 27969,
    "kind": "film",
    "spineNumber": 741,
    "title": "My Winnipeg",
    "director": "Guy Maddin",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/ed79ccf0e591ea805214843f3731d138/XQizF2lrV1C8llF8iq6LvJn0X9wR8Z_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/ed79ccf0e591ea805214843f3731d138/XQizF2lrV1C8llF8iq6LvJn0X9wR8Z_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/ed79ccf0e591ea805214843f3731d138/XQizF2lrV1C8llF8iq6LvJn0X9wR8Z_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/ed79ccf0e591ea805214843f3731d138/XQizF2lrV1C8llF8iq6LvJn0X9wR8Z_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27969-my-winnipeg",
    "spineColor": "#26282e",
    "titleZh": "我的温尼伯",
    "year": 2007,
    "country": "Canada",
    "runtimeMinutes": 80,
    "colorMode": "Black & White",
    "synopsis": "Guy Maddin’s playful, dreamlike “docu-fantasia” blends civic folklore, childhood memories, and silent-cinema aesthetics in snowbound Winnipeg.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Guy Maddin and Robert Enright on MY WINNIPEG",
      "Evan Johnson and Guy Maddin Cine-Essays: Cold",
      "Evan Johnson and Guy Maddin Cine-Essays: Colours",
      "Evan Johnson and Guy Maddin Cine-Essays: Elms",
      "Evan Johnson and Guy Maddin Cine-Essays: Puberty",
      "Guy Maddin on ONLY DREAM THINGS",
      "Guy Maddin on SINCLAIR",
      "Guy Maddin on SPANKY: TO THE PIER AND BACK"
    ]
  },
  "film-27673": {
    "id": "film-27673",
    "criterionId": 27673,
    "kind": "film",
    "spineNumber": 601,
    "title": "Letter Never Sent",
    "director": "Mikhail Kalatozov",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/beccaaa7a0fd41e893db3f406c82b3a5/ZrOOyiw3uM183nl43u46kFpLGvAZXr_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/beccaaa7a0fd41e893db3f406c82b3a5/ZrOOyiw3uM183nl43u46kFpLGvAZXr_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/beccaaa7a0fd41e893db3f406c82b3a5/ZrOOyiw3uM183nl43u46kFpLGvAZXr_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/beccaaa7a0fd41e893db3f406c82b3a5/ZrOOyiw3uM183nl43u46kFpLGvAZXr_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27673-letter-never-sent",
    "spineColor": "#262f2c",
    "originalTitle": "Neotpravlennoye pismo",
    "titleZh": "未寄出的信",
    "year": 1960,
    "country": "Soviet Union",
    "runtimeMinutes": 96,
    "colorMode": "Black & White",
    "synopsis": "Four Soviet geologists searching for diamonds in the Siberian wilderness battle an engulfing forest fire in a feat of kinetic cinematography.",
    "languages": [
      "Russian"
    ]
  },
  "boxset-1427": {
    "id": "boxset-1427",
    "criterionId": 1427,
    "kind": "boxset",
    "spineNumber": null,
    "title": "Ingmar Bergman’s Cinema",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1929-4d592bff5abc636d45619dfd6d997edd/tKFKOgGoH5bF64n2r7YLfezGOkZBvO_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1929-4d592bff5abc636d45619dfd6d997edd/tKFKOgGoH5bF64n2r7YLfezGOkZBvO_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1929-4d592bff5abc636d45619dfd6d997edd/tKFKOgGoH5bF64n2r7YLfezGOkZBvO_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1929-4d592bff5abc636d45619dfd6d997edd/tKFKOgGoH5bF64n2r7YLfezGOkZBvO_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/1427-ingmar-bergman-s-cinema",
    "spineColor": "#eae4d8",
    "titleZh": "英格玛·伯格曼电影全集",
    "year": "1946–2003",
    "country": "Sweden",
    "colorMode": "Color / B&W",
    "synopsis": "Criterion’s landmark centennial box set uniting thirty-nine films by Ingmar Bergman arranged as a curated film festival.",
    "includedFilms": [
      {
        "title": "Crisis",
        "titleZh": "危机",
        "year": 1946,
        "director": "Ingmar Bergman"
      },
      {
        "title": "A Ship to India",
        "titleZh": "驶往印度之船",
        "year": 1947,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Port of Call",
        "titleZh": "港口",
        "year": 1948,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Thirst",
        "titleZh": "渴",
        "year": 1949,
        "director": "Ingmar Bergman"
      },
      {
        "title": "To Joy",
        "titleZh": "走向欢乐",
        "year": 1950,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Summer Interlude",
        "titleZh": "夏日插曲",
        "year": 1951,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Waiting Women",
        "titleZh": "女人们的期待",
        "year": 1952,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Summer with Monika",
        "titleZh": "不良少女莫妮卡",
        "year": 1953,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Sawdust and Tinsel",
        "titleZh": "裸夜",
        "year": 1953,
        "director": "Ingmar Bergman"
      },
      {
        "title": "A Lesson in Love",
        "titleZh": "爱情课",
        "year": 1954,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Dreams",
        "titleZh": "梦",
        "year": 1955,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Smiles of a Summer Night",
        "titleZh": "夏夜的微笑",
        "year": 1955,
        "director": "Ingmar Bergman"
      },
      {
        "title": "The Seventh Seal",
        "titleZh": "第七封印",
        "year": 1957,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Wild Strawberries",
        "titleZh": "野草莓",
        "year": 1957,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Brink of Life",
        "titleZh": "生命的边缘",
        "year": 1958,
        "director": "Ingmar Bergman"
      },
      {
        "title": "The Magician",
        "titleZh": "魔术师",
        "year": 1958,
        "director": "Ingmar Bergman"
      },
      {
        "title": "The Virgin Spring",
        "titleZh": "处女泉",
        "year": 1960,
        "director": "Ingmar Bergman"
      },
      {
        "title": "The Devil’s Eye",
        "titleZh": "魔鬼的眼睛",
        "year": 1960,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Through a Glass Darkly",
        "titleZh": "犹在镜中",
        "year": 1961,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Winter Light",
        "titleZh": "冬日之光",
        "year": 1963,
        "director": "Ingmar Bergman"
      },
      {
        "title": "The Silence",
        "titleZh": "沉默",
        "year": 1963,
        "director": "Ingmar Bergman"
      },
      {
        "title": "All These Women",
        "titleZh": "谈谈这些女人",
        "year": 1964,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Persona",
        "titleZh": "假面",
        "year": 1966,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Hour of the Wolf",
        "titleZh": "狼的时刻",
        "year": 1968,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Shame",
        "titleZh": "羞耻",
        "year": 1968,
        "director": "Ingmar Bergman"
      },
      {
        "title": "The Rite",
        "titleZh": "仪式",
        "year": 1969,
        "director": "Ingmar Bergman"
      },
      {
        "title": "The Passion of Anna",
        "titleZh": "激情",
        "year": 1969,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Fårö Document",
        "titleZh": "法罗岛纪事",
        "year": 1970,
        "director": "Ingmar Bergman"
      },
      {
        "title": "The Touch",
        "titleZh": "接触",
        "year": 1971,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Cries and Whispers",
        "titleZh": "呼喊与细语",
        "year": 1972,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Scenes from a Marriage",
        "titleZh": "婚姻生活",
        "year": 1973,
        "director": "Ingmar Bergman"
      },
      {
        "title": "The Magic Flute",
        "titleZh": "魔笛",
        "year": 1975,
        "director": "Ingmar Bergman"
      },
      {
        "title": "The Serpent’s Egg",
        "titleZh": "蛇蛋",
        "year": 1977,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Autumn Sonata",
        "titleZh": "秋日奏鸣曲",
        "year": 1978,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Fårö Document 1979",
        "titleZh": "法罗岛纪事 1979",
        "year": 1979,
        "director": "Ingmar Bergman"
      },
      {
        "title": "From the Life of the Marionettes",
        "titleZh": "傀儡生命",
        "year": 1980,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Fanny and Alexander",
        "titleZh": "芬妮与亚历山大",
        "year": "1982–1983",
        "director": "Ingmar Bergman",
        "note": "Theatrical & TV"
      },
      {
        "title": "After the Rehearsal",
        "titleZh": "排练之后",
        "year": 1984,
        "director": "Ingmar Bergman"
      },
      {
        "title": "Saraband",
        "titleZh": "萨拉邦德",
        "year": 2003,
        "director": "Ingmar Bergman"
      }
    ]
  },
  "boxset-3626": {
    "id": "boxset-3626",
    "criterionId": 3626,
    "kind": "boxset",
    "spineNumber": null,
    "title": "Essential Fellini",
    "director": "Collector’s Set",
    "formats": [
      {
        "format": "Box Set",
        "discs": 3
      }
    ],
    "primaryFormat": "Box Set",
    "caseThickness": "box-22mm",
    "posterUrl": "https://images.criterion.com/product_images/1970-d88f2a72d695ba37007f5bfe1edbcbd9/rzzMOoJGbRuzPAk7LD9GjUJ1AiPtVp_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/product_images/1970-d88f2a72d695ba37007f5bfe1edbcbd9/rzzMOoJGbRuzPAk7LD9GjUJ1AiPtVp_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/product_images/1970-d88f2a72d695ba37007f5bfe1edbcbd9/rzzMOoJGbRuzPAk7LD9GjUJ1AiPtVp_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/product_images/1970-d88f2a72d695ba37007f5bfe1edbcbd9/rzzMOoJGbRuzPAk7LD9GjUJ1AiPtVp_large.jpg",
    "officialUrl": "https://www.criterion.com/boxsets/3626-essential-fellini",
    "spineColor": "#8a2926",
    "titleZh": "费德里科·费里尼典藏全集",
    "year": "1950–1987",
    "country": "Italy",
    "colorMode": "Color / B&W",
    "synopsis": "Fourteen essential features celebrating the boundless imagination, carnival energy, and humanism of Italian master Federico Fellini.",
    "includedFilms": [
      {
        "title": "Variety Lights",
        "titleZh": "卖艺春秋",
        "year": 1950,
        "director": "Federico Fellini & Alberto Lattuada"
      },
      {
        "title": "The White Sheik",
        "titleZh": "白酋长",
        "year": 1952,
        "director": "Federico Fellini"
      },
      {
        "title": "I vitelloni",
        "titleZh": "浪荡儿",
        "year": 1953,
        "director": "Federico Fellini"
      },
      {
        "title": "La strada",
        "titleZh": "大路",
        "year": 1954,
        "director": "Federico Fellini"
      },
      {
        "title": "Il bidone",
        "titleZh": "骗子",
        "year": 1955,
        "director": "Federico Fellini"
      },
      {
        "title": "Nights of Cabiria",
        "titleZh": "卡比利亚之夜",
        "year": 1957,
        "director": "Federico Fellini"
      },
      {
        "title": "La dolce vita",
        "titleZh": "甜蜜的生活",
        "year": 1960,
        "director": "Federico Fellini"
      },
      {
        "title": "8½",
        "titleZh": "八部半",
        "year": 1963,
        "director": "Federico Fellini"
      },
      {
        "title": "Juliet of the Spirits",
        "titleZh": "朱丽叶与魔鬼",
        "year": 1965,
        "director": "Federico Fellini"
      },
      {
        "title": "Fellini Satyricon",
        "titleZh": "爱情神话",
        "year": 1969,
        "director": "Federico Fellini"
      },
      {
        "title": "Roma",
        "titleZh": "罗马风情画",
        "year": 1972,
        "director": "Federico Fellini"
      },
      {
        "title": "Amarcord",
        "titleZh": "阿玛柯德",
        "year": 1973,
        "director": "Federico Fellini"
      },
      {
        "title": "And the Ship Sails On",
        "titleZh": "扬帆",
        "year": 1983,
        "director": "Federico Fellini"
      },
      {
        "title": "Intervista",
        "titleZh": "访谈录",
        "year": 1987,
        "director": "Federico Fellini"
      }
    ]
  },
  "film-352": {
    "id": "film-352",
    "criterionId": 352,
    "kind": "film",
    "spineNumber": 134,
    "title": "Häxan",
    "director": "Benjamin Christensen",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/61e9ee86f43dcf3bfecafe032299b9f3/WU2TTrhW3pd1lKQ9tk4zH4b20JSv40_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/61e9ee86f43dcf3bfecafe032299b9f3/WU2TTrhW3pd1lKQ9tk4zH4b20JSv40_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/61e9ee86f43dcf3bfecafe032299b9f3/WU2TTrhW3pd1lKQ9tk4zH4b20JSv40_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/61e9ee86f43dcf3bfecafe032299b9f3/WU2TTrhW3pd1lKQ9tk4zH4b20JSv40_large.jpg",
    "officialUrl": "https://www.criterion.com/films/352-haxan",
    "spineColor": "#231e24",
    "titleZh": "历代巫术",
    "year": 1922,
    "country": "Sweden / Denmark",
    "runtimeMinutes": 105,
    "colorMode": "Black & White",
    "synopsis": "Benjamin Christensen’s uncanny silent essay-film blends scholarly history with phantasmagoric recreations of medieval witchcraft.",
    "languages": [
      "Swedish"
    ],
    "specialFeatures": [
      "Commentary: Casper Tybjerg",
      "Benjamin Christensen on HÄXAN",
      "HÄXAN Outtakes",
      "Witchcraft Through the Ages"
    ]
  },
  "film-27848": {
    "id": "film-27848",
    "criterionId": 27848,
    "kind": "film",
    "spineNumber": 650,
    "title": "A Man Escaped",
    "director": "Robert Bresson",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/a40ed687d5140180d4800050b1822fbf/WYZyuQWtipLuvNo5zcMjy9vFp9Bpze_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/a40ed687d5140180d4800050b1822fbf/WYZyuQWtipLuvNo5zcMjy9vFp9Bpze_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/a40ed687d5140180d4800050b1822fbf/WYZyuQWtipLuvNo5zcMjy9vFp9Bpze_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/a40ed687d5140180d4800050b1822fbf/WYZyuQWtipLuvNo5zcMjy9vFp9Bpze_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27848-a-man-escaped",
    "spineColor": "#232528",
    "originalTitle": "Un condamné à mort s’est échappé",
    "titleZh": "死囚越狱",
    "year": 1956,
    "country": "France",
    "runtimeMinutes": 101,
    "colorMode": "Black & White",
    "synopsis": "Based on a true account, Robert Bresson distills a French Resistance officer’s patient prison escape into pure suspense and sound design.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "The Road to Bresson",
      "The Essence of Forms",
      "Functions of Film Sound",
      "Paul Dano on A MAN ESCAPED"
    ]
  },
  "film-28646": {
    "id": "film-28646",
    "criterionId": 28646,
    "kind": "film",
    "spineNumber": 762,
    "title": "A Master Builder",
    "director": "Jonathan Demme",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/4d12d0b6523c10060860b2695f32672f/KmC0p8LFp4dAfgyLalLkQRoZgakcY3_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/4d12d0b6523c10060860b2695f32672f/KmC0p8LFp4dAfgyLalLkQRoZgakcY3_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/4d12d0b6523c10060860b2695f32672f/KmC0p8LFp4dAfgyLalLkQRoZgakcY3_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/4d12d0b6523c10060860b2695f32672f/KmC0p8LFp4dAfgyLalLkQRoZgakcY3_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28646-a-master-builder",
    "spineColor": "#36322d",
    "titleZh": "建筑大师",
    "year": 2013,
    "country": "United States",
    "runtimeMinutes": 126,
    "colorMode": "Color",
    "synopsis": "Jonathan Demme reunites with André Gregory and Wallace Shawn for an intense, intimate adaptation of Henrik Ibsen’s late play.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "The Ibsen Project",
      "Hilde and Aline",
      "Over Time"
    ]
  },
  "film-1093": {
    "id": "film-1093",
    "criterionId": 1093,
    "kind": "film",
    "spineNumber": 479,
    "title": "My Dinner with André",
    "director": "Louis Malle",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/55540be3417fc8d3aca18151f48009d7/1wrYMIHOtZzcuJuYju1L7NYD14iLdR_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/55540be3417fc8d3aca18151f48009d7/1wrYMIHOtZzcuJuYju1L7NYD14iLdR_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/55540be3417fc8d3aca18151f48009d7/1wrYMIHOtZzcuJuYju1L7NYD14iLdR_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/55540be3417fc8d3aca18151f48009d7/1wrYMIHOtZzcuJuYju1L7NYD14iLdR_large.jpg",
    "officialUrl": "https://www.criterion.com/films/1093-my-dinner-with-andre",
    "spineColor": "#3b2c25",
    "titleZh": "与安德烈晚餐",
    "year": 1981,
    "country": "United States",
    "runtimeMinutes": 110,
    "colorMode": "Color",
    "synopsis": "Playwright Wallace Shawn and theater director André Gregory spend an engrossing evening at a Manhattan restaurant debating art, existence, and wonder.",
    "originalTitle": "My Dinner with Andre",
    "languages": [
      "English"
    ]
  },
  "film-33246": {
    "id": "film-33246",
    "criterionId": 33246,
    "kind": "film",
    "spineNumber": 1161,
    "title": "WALL·E",
    "director": "Andrew Stanton",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/0d4a92b3c7f846f4ab4b202fd3fc6973/mje5UAVt8hzxxB3sY11YZ53LfXNcxo_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/0d4a92b3c7f846f4ab4b202fd3fc6973/mje5UAVt8hzxxB3sY11YZ53LfXNcxo_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/0d4a92b3c7f846f4ab4b202fd3fc6973/mje5UAVt8hzxxB3sY11YZ53LfXNcxo_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/0d4a92b3c7f846f4ab4b202fd3fc6973/mje5UAVt8hzxxB3sY11YZ53LfXNcxo_large.jpg",
    "officialUrl": "https://www.criterion.com/films/33246-wall-e",
    "spineColor": "#243447",
    "titleZh": "机器人总动员",
    "year": 2008,
    "country": "United States",
    "runtimeMinutes": 98,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Andrew Stanton’s beloved Pixar sci-fi romance follows a solitary trash-compacting robot left on an abandoned Earth who discovers a living plant and love.",
    "languages": [
      "English"
    ]
  },
  "film-1078": {
    "id": "film-1078",
    "criterionId": 1078,
    "kind": "film",
    "spineNumber": 461,
    "title": "Hobson’s Choice",
    "director": "David Lean",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/8631ea9c3288d0ff883f0d69492bdf5b/oOSHQNTTAaJaaUfZpFEG537rc6BQgg_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/8631ea9c3288d0ff883f0d69492bdf5b/oOSHQNTTAaJaaUfZpFEG537rc6BQgg_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/8631ea9c3288d0ff883f0d69492bdf5b/oOSHQNTTAaJaaUfZpFEG537rc6BQgg_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/8631ea9c3288d0ff883f0d69492bdf5b/oOSHQNTTAaJaaUfZpFEG537rc6BQgg_large.jpg",
    "officialUrl": "https://www.criterion.com/films/1078-hobson-s-choice",
    "spineColor": "#322e2b",
    "titleZh": "女大不中留",
    "year": 1954,
    "country": "United Kingdom",
    "runtimeMinutes": 107,
    "colorMode": "Black & White",
    "synopsis": "Charles Laughton shines as a blustering Victorian bootmaker outwitted by his fiercely independent eldest daughter in David Lean’s buoyant comedy.",
    "originalTitle": "Hobson's Choice",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Ari Aster on HOBSON’S CHOICE"
    ]
  },
  "film-33280": {
    "id": "film-33280",
    "criterionId": 33280,
    "kind": "film",
    "spineNumber": 1245,
    "title": "The Mother and the Whore",
    "director": "Jean Eustache",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/926b035a37fcf58a2d54c64a40405c9c/QdR05drSnwDSVL4xlQVt9mqK5LuxBy_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/926b035a37fcf58a2d54c64a40405c9c/QdR05drSnwDSVL4xlQVt9mqK5LuxBy_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/926b035a37fcf58a2d54c64a40405c9c/QdR05drSnwDSVL4xlQVt9mqK5LuxBy_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/926b035a37fcf58a2d54c64a40405c9c/QdR05drSnwDSVL4xlQVt9mqK5LuxBy_large.jpg",
    "officialUrl": "https://www.criterion.com/films/33280-the-mother-and-the-whore",
    "spineColor": "#1f2126",
    "originalTitle": "La maman et la putain",
    "titleZh": "妈妈与妓女",
    "year": 1973,
    "country": "France",
    "runtimeMinutes": 217,
    "colorMode": "Black & White",
    "synopsis": "Jean Eustache’s raw, loquacious post-1968 Parisian landmark charts an unstable romantic triangle between an aimless dandy and two complex women.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Jean-Pierre Gorin and Rachel Kushner",
      "Françoise Lebrun",
      "Cannes, 1973",
      "THE MOTHER AND THE WHORE: The Restoration"
    ]
  },
  "film-30369": {
    "id": "film-30369",
    "criterionId": 30369,
    "kind": "film",
    "spineNumber": 1261,
    "title": "The Wind Will Carry Us",
    "director": "Abbas Kiarostami",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/7815778c83aa11121bdf5ea09edf0698/DlZYgj4vHeN41EdVNjBSxyO9ZtsrKH_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/7815778c83aa11121bdf5ea09edf0698/DlZYgj4vHeN41EdVNjBSxyO9ZtsrKH_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/7815778c83aa11121bdf5ea09edf0698/DlZYgj4vHeN41EdVNjBSxyO9ZtsrKH_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/7815778c83aa11121bdf5ea09edf0698/DlZYgj4vHeN41EdVNjBSxyO9ZtsrKH_large.jpg",
    "officialUrl": "https://www.criterion.com/films/30369-the-wind-will-carry-us",
    "spineColor": "#6b5438",
    "originalTitle": "Bad ma ra khahad bord",
    "titleZh": "随风而逝",
    "year": 1999,
    "country": "Iran / France",
    "runtimeMinutes": 118,
    "colorMode": "Color",
    "synopsis": "An urban engineer visits a remote Kurdish village with a mysterious mission, discovering patience and quiet beauty in Abbas Kiarostami’s poetic work.",
    "languages": [
      "Persian"
    ],
    "specialFeatures": [
      "Kiarostami: A Lesson in Cinema",
      "Kiarostami, the Poet"
    ]
  },
  "film-34891": {
    "id": "film-34891",
    "criterionId": 34891,
    "kind": "film",
    "spineNumber": 1259,
    "title": "Anora",
    "director": "Sean Baker",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/466faeed676cd3e026e28a0e435da558/d2f5QlDfe2kSf6PyeOke0Sjggj3YA9_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/466faeed676cd3e026e28a0e435da558/d2f5QlDfe2kSf6PyeOke0Sjggj3YA9_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/466faeed676cd3e026e28a0e435da558/d2f5QlDfe2kSf6PyeOke0Sjggj3YA9_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/466faeed676cd3e026e28a0e435da558/d2f5QlDfe2kSf6PyeOke0Sjggj3YA9_large.jpg",
    "officialUrl": "https://www.criterion.com/films/34891-anora",
    "spineColor": "#6e2238",
    "titleZh": "阿诺拉",
    "year": 2024,
    "country": "United States",
    "runtimeMinutes": 139,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Sean Baker’s Palme d’Or winner follows a Brooklyn sex worker whose impulsive whirlwind marriage to a Russian oligarch’s son triggers a frantic New York chase.",
    "languages": [
      "English"
    ]
  },
  "film-30085": {
    "id": "film-30085",
    "criterionId": 30085,
    "kind": "film",
    "spineNumber": 1258,
    "title": "Prince of Broadway",
    "director": "Sean Baker",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/328d7aca22d076c51943385f3f43f97b/vQ1DcARfMogiMNJe3pbAE5CrY7qa7u_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/328d7aca22d076c51943385f3f43f97b/vQ1DcARfMogiMNJe3pbAE5CrY7qa7u_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/328d7aca22d076c51943385f3f43f97b/vQ1DcARfMogiMNJe3pbAE5CrY7qa7u_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/328d7aca22d076c51943385f3f43f97b/vQ1DcARfMogiMNJe3pbAE5CrY7qa7u_large.jpg",
    "officialUrl": "https://www.criterion.com/films/30085-prince-of-broadway",
    "spineColor": "#2b3845",
    "titleZh": "百老汇小王子",
    "year": 2008,
    "country": "United States",
    "runtimeMinutes": 100,
    "colorMode": "Color",
    "synopsis": "A charismatic Ghanaian street hustler selling knockoff luxury goods in Manhattan finds his hustle upended when an ex leaves him with a toddler.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Darren Dean, Karren Karagulian, and Victoria Tate",
      "Commentary: Sean Baker",
      "Introduction by Sean Baker",
      "Archival Interviews",
      "Meet the Hustlers",
      "Reflections on PRINCE OF BROADWAY",
      "Restoration Demonstration",
      "Original Theatrical Trailer"
    ]
  },
  "film-298": {
    "id": "film-298",
    "criterionId": 298,
    "kind": "film",
    "spineNumber": 331,
    "title": "Late Spring",
    "director": "Yasujiro Ozu",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/b36c368d289d0dead068cd8a35524d59/75M2sRH7tFJjp4gxf1QNvLDp3qA8CS_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/b36c368d289d0dead068cd8a35524d59/75M2sRH7tFJjp4gxf1QNvLDp3qA8CS_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/b36c368d289d0dead068cd8a35524d59/75M2sRH7tFJjp4gxf1QNvLDp3qA8CS_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/b36c368d289d0dead068cd8a35524d59/75M2sRH7tFJjp4gxf1QNvLDp3qA8CS_large.jpg",
    "officialUrl": "https://www.criterion.com/films/298-late-spring",
    "spineColor": "#dcd5c7",
    "originalTitle": "Banshun",
    "titleZh": "晚春",
    "year": 1949,
    "country": "Japan",
    "runtimeMinutes": 108,
    "colorMode": "Black & White",
    "synopsis": "Setsuko Hara and Chishu Ryu star in Yasujiro Ozu’s tender masterpiece about a widowed father gently nudging his devoted daughter toward marriage.",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "Commentary: Richard Peña"
    ]
  },
  "film-153": {
    "id": "film-153",
    "criterionId": 153,
    "kind": "film",
    "spineNumber": 385,
    "title": "Army of Shadows",
    "director": "Jean-Pierre Melville",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/c9f771825b3863450ecfec9e8b440f05/YKQb8TICsflKZMMU2SEbsOH8x5eZrj_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/c9f771825b3863450ecfec9e8b440f05/YKQb8TICsflKZMMU2SEbsOH8x5eZrj_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/c9f771825b3863450ecfec9e8b440f05/YKQb8TICsflKZMMU2SEbsOH8x5eZrj_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/c9f771825b3863450ecfec9e8b440f05/YKQb8TICsflKZMMU2SEbsOH8x5eZrj_large.jpg",
    "officialUrl": "https://www.criterion.com/films/153-army-of-shadows",
    "spineColor": "#252f38",
    "originalTitle": "L’armée des ombres",
    "titleZh": "影子部队",
    "year": 1969,
    "country": "France / Italy",
    "runtimeMinutes": 145,
    "colorMode": "Color",
    "synopsis": "Jean-Pierre Melville’s somber, gripping portrait of the French Resistance honors the quiet courage and agonizing choices of underground fighters.",
    "languages": [
      "French"
    ]
  },
  "film-27975": {
    "id": "film-27975",
    "criterionId": 27975,
    "kind": "film",
    "spineNumber": 1040,
    "title": "Toni",
    "director": "Jean Renoir",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/aacbb5b878efc61768c0c5af10acce40/yV3pen379RJU2H3mgtDNlZBAh7RKD9_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/aacbb5b878efc61768c0c5af10acce40/yV3pen379RJU2H3mgtDNlZBAh7RKD9_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/aacbb5b878efc61768c0c5af10acce40/yV3pen379RJU2H3mgtDNlZBAh7RKD9_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/aacbb5b878efc61768c0c5af10acce40/yV3pen379RJU2H3mgtDNlZBAh7RKD9_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27975-toni",
    "spineColor": "#3c352d",
    "titleZh": "托尼",
    "year": 1935,
    "country": "France",
    "runtimeMinutes": 84,
    "colorMode": "Black & White",
    "synopsis": "Shot on location in Provence with natural sound, Jean Renoir’s stark tale of an Italian immigrant quarry worker foreshadowed Italian neorealism.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Commentary: Kent Jones and Phillip Lopate",
      "TONI Introduction by Jean Renoir",
      "Christopher Faulkner on TONI"
    ]
  },
  "film-878": {
    "id": "film-878",
    "criterionId": 878,
    "kind": "film",
    "spineNumber": 291,
    "title": "Heaven Can Wait",
    "director": "Ernst Lubitsch",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/32733405999f6d20de0c95bd1926477c/ecKm08fXGu2A6lONTOHwjjEBevdUrO_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/32733405999f6d20de0c95bd1926477c/ecKm08fXGu2A6lONTOHwjjEBevdUrO_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/32733405999f6d20de0c95bd1926477c/ecKm08fXGu2A6lONTOHwjjEBevdUrO_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/32733405999f6d20de0c95bd1926477c/ecKm08fXGu2A6lONTOHwjjEBevdUrO_large.jpg",
    "officialUrl": "https://www.criterion.com/films/878-heaven-can-wait",
    "spineColor": "#7c2c32",
    "titleZh": "天堂可以等待",
    "year": 1943,
    "country": "United States",
    "runtimeMinutes": 112,
    "colorMode": "Color",
    "synopsis": "A lifelong bon vivant pleads his case at the gates of Hell by recounting seventy years of folly and devotion in Ernst Lubitsch’s Technicolor gem.",
    "languages": [
      "English"
    ]
  },
  "film-28047": {
    "id": "film-28047",
    "criterionId": 28047,
    "kind": "film",
    "spineNumber": 710,
    "title": "Judex",
    "director": "Georges Franju",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/257d1602c6a7da83cb3a70db7349bbaf/OXzoGLF8Og7Ffj3X2nJk35Q9nqpSa1_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/257d1602c6a7da83cb3a70db7349bbaf/OXzoGLF8Og7Ffj3X2nJk35Q9nqpSa1_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/257d1602c6a7da83cb3a70db7349bbaf/OXzoGLF8Og7Ffj3X2nJk35Q9nqpSa1_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/257d1602c6a7da83cb3a70db7349bbaf/OXzoGLF8Og7Ffj3X2nJk35Q9nqpSa1_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28047-judex",
    "spineColor": "#1e2128",
    "titleZh": "无面人朱迪克斯",
    "year": 1963,
    "country": "France / Italy",
    "runtimeMinutes": 98,
    "colorMode": "Black & White",
    "synopsis": "Georges Franju crafts a poetic, dreamlike homage to Louis Feuillade’s silent crime serials featuring a masked avenger in a bird costume.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Jacques Champreux on JUDEX",
      "Francine Bergé on JUDEX",
      "“Cinéma de notre temps”: On Georges Franju",
      "Le grand Méliès",
      "Hôtel des invalides"
    ]
  },
  "film-1929": {
    "id": "film-1929",
    "criterionId": 1929,
    "kind": "film",
    "spineNumber": 507,
    "title": "Bigger Than Life",
    "director": "Nicholas Ray",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/d4d406ae48cd0fbfc78216e2efb5bf43/NEeX7phTkN3xjrd1deXb0RmokIXDG3_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/d4d406ae48cd0fbfc78216e2efb5bf43/NEeX7phTkN3xjrd1deXb0RmokIXDG3_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/d4d406ae48cd0fbfc78216e2efb5bf43/NEeX7phTkN3xjrd1deXb0RmokIXDG3_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/d4d406ae48cd0fbfc78216e2efb5bf43/NEeX7phTkN3xjrd1deXb0RmokIXDG3_large.jpg",
    "officialUrl": "https://www.criterion.com/films/1929-bigger-than-life",
    "spineColor": "#752524",
    "titleZh": "比生命更重要",
    "year": 1956,
    "country": "United States",
    "runtimeMinutes": 95,
    "colorMode": "Color",
    "synopsis": "James Mason gives a towering performance as a mild-mannered teacher whose cortisone treatment spirals into suburban megalomania in Nicholas Ray’s CinemaScope drama.",
    "languages": [
      "English"
    ]
  },
  "film-348": {
    "id": "film-348",
    "criterionId": 348,
    "kind": "film",
    "spineNumber": 333,
    "title": "Fists in the Pocket",
    "director": "Marco Bellocchio",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/bfe837a00f091aaa9e9223903ad717e2/PtBArZqMvX55aE1Py7CcJJRqtMFXy7_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/bfe837a00f091aaa9e9223903ad717e2/PtBArZqMvX55aE1Py7CcJJRqtMFXy7_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/bfe837a00f091aaa9e9223903ad717e2/PtBArZqMvX55aE1Py7CcJJRqtMFXy7_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/bfe837a00f091aaa9e9223903ad717e2/PtBArZqMvX55aE1Py7CcJJRqtMFXy7_large.jpg",
    "officialUrl": "https://www.criterion.com/films/348-fists-in-the-pocket",
    "spineColor": "#23252a",
    "originalTitle": "I pugni in tasca",
    "titleZh": "口袋里的拳头",
    "year": 1965,
    "country": "Italy",
    "runtimeMinutes": 107,
    "colorMode": "Black & White",
    "synopsis": "Marco Bellocchio’s ferocious debut follows a disturbed young man plotting drastic measures to liberate his older brother from their dysfunctional family.",
    "languages": [
      "Italian"
    ],
    "specialFeatures": [
      "FISTS IN THE POCKET: Bernardo Bertolucci Afterword",
      "A Need for Change"
    ]
  },
  "film-27666": {
    "id": "film-27666",
    "criterionId": 27666,
    "kind": "film",
    "spineNumber": 1155,
    "title": "Cure",
    "director": "Kiyoshi Kurosawa",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/925982655484f8f36791ef967697d522/gzPHGDVDcEY9p6kUkVX71Hv2YLZOdp_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/925982655484f8f36791ef967697d522/gzPHGDVDcEY9p6kUkVX71Hv2YLZOdp_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/925982655484f8f36791ef967697d522/gzPHGDVDcEY9p6kUkVX71Hv2YLZOdp_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/925982655484f8f36791ef967697d522/gzPHGDVDcEY9p6kUkVX71Hv2YLZOdp_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27666-cure",
    "spineColor": "#1f2a2d",
    "originalTitle": "Kyua",
    "titleZh": "X圣治",
    "year": 1997,
    "country": "Japan",
    "runtimeMinutes": 111,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "A Tokyo detective investigates a string of grisly murders committed by ordinary citizens with no memory or motive in Kiyoshi Kurosawa’s hypnotic thriller.",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "(There Is No) CURE",
      "Kiyoshi Kurosawa and Ryusuke Hamaguchi on CURE",
      "Koji Yakusho on CURE",
      "Masato Hagiwara on CURE",
      "Kiyoshi Kurosawa on CURE",
      "CURE Original Trailer",
      "CURE Teaser Trailer"
    ]
  },
  "film-28570": {
    "id": "film-28570",
    "criterionId": 28570,
    "kind": "film",
    "spineNumber": 732,
    "title": "My Darling Clementine",
    "director": "John Ford",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/382b3bdf34ee6057403e947817456b38/I8Z5Bln46SVpTSdqJB4E1ChE1CutI2_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/382b3bdf34ee6057403e947817456b38/I8Z5Bln46SVpTSdqJB4E1ChE1CutI2_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/382b3bdf34ee6057403e947817456b38/I8Z5Bln46SVpTSdqJB4E1ChE1CutI2_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/382b3bdf34ee6057403e947817456b38/I8Z5Bln46SVpTSdqJB4E1ChE1CutI2_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28570-my-darling-clementine",
    "spineColor": "#332c25",
    "titleZh": "侠骨柔情",
    "year": 1946,
    "country": "United States",
    "runtimeMinutes": 97,
    "colorMode": "Black & White",
    "synopsis": "Henry Fonda brings quiet dignity to Wyatt Earp in John Ford’s poetic retelling of the road to the Gunfight at the O.K. Corral.",
    "languages": [
      "English"
    ]
  },
  "film-28891": {
    "id": "film-28891",
    "criterionId": 28891,
    "kind": "film",
    "spineNumber": 983,
    "title": "War and Peace",
    "director": "Sergei Bondarchuk",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/b020b5c4e0643af7c3cce7b62e224d5c/OnWiOZAjxlU7pHnN9Z7Yb9NJVfYhLX_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/b020b5c4e0643af7c3cce7b62e224d5c/OnWiOZAjxlU7pHnN9Z7Yb9NJVfYhLX_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/b020b5c4e0643af7c3cce7b62e224d5c/OnWiOZAjxlU7pHnN9Z7Yb9NJVfYhLX_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/b020b5c4e0643af7c3cce7b62e224d5c/OnWiOZAjxlU7pHnN9Z7Yb9NJVfYhLX_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28891-war-and-peace",
    "spineColor": "#592222",
    "originalTitle": "Voyna i mir",
    "titleZh": "战争与和平",
    "year": 1966,
    "country": "Soviet Union",
    "runtimeMinutes": 422,
    "colorMode": "Color",
    "synopsis": "Sergei Bondarchuk’s monumental four-part adaptation of Tolstoy’s novel pairs sweeping Napoleonic battle choreography with intimate human drama.",
    "languages": [
      "English"
    ]
  },
  "film-28560": {
    "id": "film-28560",
    "criterionId": 28560,
    "kind": "film",
    "spineNumber": 681,
    "title": "Frances Ha",
    "director": "Noah Baumbach",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/696c37eed59910dfea4434e026341851/inQvZ3WX3kf2maiBNowA2WVCzoqTOe_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/696c37eed59910dfea4434e026341851/inQvZ3WX3kf2maiBNowA2WVCzoqTOe_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/696c37eed59910dfea4434e026341851/inQvZ3WX3kf2maiBNowA2WVCzoqTOe_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/696c37eed59910dfea4434e026341851/inQvZ3WX3kf2maiBNowA2WVCzoqTOe_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28560-frances-ha",
    "spineColor": "#222428",
    "titleZh": "弗兰西丝·哈",
    "year": 2012,
    "country": "United States",
    "runtimeMinutes": 86,
    "colorMode": "Black & White",
    "directorApproved": true,
    "synopsis": "Greta Gerwig radiates irrepressible charm as an aspiring New York dancer navigating friendship, ambition, and turning twenty-seven.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Peter Bogdanovich and Noah Baumbach on FRANCES HA",
      "Sarah Polley and Greta Gerwig on FRANCES HA",
      "Interpreting Reality"
    ]
  },
  "film-683": {
    "id": "film-683",
    "criterionId": 683,
    "kind": "film",
    "spineNumber": 141,
    "title": "Children of Paradise",
    "director": "Marcel Carné",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/2d9f026ba2ed7a6a778659322439ef90/RdeFsW6ga3pD4eGAnCIv97Q5bJV6pF_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/2d9f026ba2ed7a6a778659322439ef90/RdeFsW6ga3pD4eGAnCIv97Q5bJV6pF_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/2d9f026ba2ed7a6a778659322439ef90/RdeFsW6ga3pD4eGAnCIv97Q5bJV6pF_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/2d9f026ba2ed7a6a778659322439ef90/RdeFsW6ga3pD4eGAnCIv97Q5bJV6pF_large.jpg",
    "officialUrl": "https://www.criterion.com/films/683-children-of-paradise",
    "spineColor": "#2d2834",
    "originalTitle": "Les enfants du paradis",
    "titleZh": "天堂的孩子",
    "year": 1945,
    "country": "France",
    "runtimeMinutes": 190,
    "colorMode": "Black & White",
    "synopsis": "Made during the German occupation of Paris, Marcel Carné and Jacques Prévert’s romantic tapestry celebrates nineteenth-century theater and doomed love.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Commentary: Brian Stonehill and Charles Affron",
      "Spotlight on French Poetic Realism",
      "Terry Gilliam on CHILDREN OF PARADISE",
      "CHILDREN OF PARADISE: Restoration Demonstraton",
      "Once Upon a Time: CHILDREN OF PARADISE",
      "The Look of CHILDREN OF PARADISE",
      "Rebecca Miller on CHILDREN OF PARADISE",
      "The Birth of CHILDREN OF PARADISE"
    ]
  },
  "film-712": {
    "id": "film-712",
    "criterionId": 712,
    "kind": "film",
    "spineNumber": 230,
    "title": "3 Women",
    "director": "Robert Altman",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/75466150cfc0b49b10f051e0c239f3fc/1rrp8R9m37AAxe9ctq9TFKwyYOQ8jW_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/75466150cfc0b49b10f051e0c239f3fc/1rrp8R9m37AAxe9ctq9TFKwyYOQ8jW_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/75466150cfc0b49b10f051e0c239f3fc/1rrp8R9m37AAxe9ctq9TFKwyYOQ8jW_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/75466150cfc0b49b10f051e0c239f3fc/1rrp8R9m37AAxe9ctq9TFKwyYOQ8jW_large.jpg",
    "officialUrl": "https://www.criterion.com/films/712-3-women",
    "spineColor": "#8c682b",
    "titleZh": "三女性",
    "year": 1977,
    "country": "United States",
    "runtimeMinutes": 124,
    "colorMode": "Color",
    "synopsis": "Shelley Duvall, Sissy Spacek, and Janice Rule inhabit Robert Altman’s uncanny California desert dreamscape of shifting identities.",
    "languages": [
      "English"
    ]
  },
  "film-28827": {
    "id": "film-28827",
    "criterionId": 28827,
    "kind": "film",
    "spineNumber": 1029,
    "title": "Husbands",
    "director": "John Cassavetes",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/78923bc7cdf6f313c2f69c4869e41bcd/jjWhLAVSs3yMPTCWDB7eRonBYK68Rv_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/78923bc7cdf6f313c2f69c4869e41bcd/jjWhLAVSs3yMPTCWDB7eRonBYK68Rv_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/78923bc7cdf6f313c2f69c4869e41bcd/jjWhLAVSs3yMPTCWDB7eRonBYK68Rv_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/78923bc7cdf6f313c2f69c4869e41bcd/jjWhLAVSs3yMPTCWDB7eRonBYK68Rv_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28827-husbands",
    "spineColor": "#2b323e",
    "titleZh": "丈夫们",
    "year": 1970,
    "country": "United States",
    "runtimeMinutes": 142,
    "colorMode": "Color",
    "synopsis": "Shaken by the sudden death of a close friend, three suburban men embark on an impulsive transatlantic binge in John Cassavetes’s raw comedy-drama.",
    "languages": [
      "English"
    ]
  },
  "film-28711": {
    "id": "film-28711",
    "criterionId": 28711,
    "kind": "film",
    "spineNumber": 952,
    "title": "The Magnificent Ambersons",
    "director": "Orson Welles",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/508da13d74af7209190380bec79002ab/KzkULFHCmg1KGSgM6OAm6LQUONSDWJ_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/508da13d74af7209190380bec79002ab/KzkULFHCmg1KGSgM6OAm6LQUONSDWJ_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/508da13d74af7209190380bec79002ab/KzkULFHCmg1KGSgM6OAm6LQUONSDWJ_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/508da13d74af7209190380bec79002ab/KzkULFHCmg1KGSgM6OAm6LQUONSDWJ_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28711-the-magnificent-ambersons",
    "spineColor": "#2b2826",
    "titleZh": "伟大的安巴逊斯",
    "year": 1942,
    "country": "United States",
    "runtimeMinutes": 88,
    "colorMode": "Black & White",
    "synopsis": "Orson Welles’s elegiac adaptation of Booth Tarkington’s novel traces the slow decline of an aristocratic Midwestern family at the dawn of the automobile age.",
    "languages": [
      "English"
    ]
  },
  "film-28404": {
    "id": "film-28404",
    "criterionId": 28404,
    "kind": "film",
    "spineNumber": 644,
    "title": "Pina",
    "director": "Wim Wenders",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/cd5973acd191096c3ae89fd48ab276ae/h8whcQ976XNpXAoGee6abfjH5sObcs_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/cd5973acd191096c3ae89fd48ab276ae/h8whcQ976XNpXAoGee6abfjH5sObcs_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/cd5973acd191096c3ae89fd48ab276ae/h8whcQ976XNpXAoGee6abfjH5sObcs_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/cd5973acd191096c3ae89fd48ab276ae/h8whcQ976XNpXAoGee6abfjH5sObcs_large.jpg",
    "officialUrl": "https://www.criterion.com/films/28404-pina",
    "spineColor": "#452336",
    "titleZh": "皮娜",
    "year": 2011,
    "country": "Germany / France / United Kingdom",
    "runtimeMinutes": 103,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Wim Wenders pays exhilarating tribute to legendary choreographer Pina Bausch through the dancers of Tanztheater Wuppertal.",
    "languages": [
      "German"
    ]
  },
  "film-742": {
    "id": "film-742",
    "criterionId": 742,
    "kind": "film",
    "spineNumber": 301,
    "title": "An Angel at My Table",
    "director": "Jane Campion",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/6785927db8aa1f07dd1962db2eb90fbe/4kQ3PHhymsEpnTpTNBvZV8NdK2i3C7_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/6785927db8aa1f07dd1962db2eb90fbe/4kQ3PHhymsEpnTpTNBvZV8NdK2i3C7_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/6785927db8aa1f07dd1962db2eb90fbe/4kQ3PHhymsEpnTpTNBvZV8NdK2i3C7_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/6785927db8aa1f07dd1962db2eb90fbe/4kQ3PHhymsEpnTpTNBvZV8NdK2i3C7_large.jpg",
    "officialUrl": "https://www.criterion.com/films/742-an-angel-at-my-table",
    "spineColor": "#5c3b28",
    "titleZh": "我桌上的天使",
    "year": 1990,
    "country": "New Zealand",
    "runtimeMinutes": 158,
    "colorMode": "Color",
    "directorApproved": true,
    "synopsis": "Jane Campion adapts author Janet Frame’s luminous autobiographies into an empathetic three-part portrait of survival and literary genius.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Jane Campion, Stuart Dryburgh, and Kerry Fox",
      "The Making of AN ANGEL AT MY TABLE",
      "AN ANGEL AT MY TABLE Six Deleted Scenes",
      "Jane Campion in Her Own Words",
      "Mira Nair on AN ANGEL AT MY TABLE"
    ]
  },
  "film-213": {
    "id": "film-213",
    "criterionId": 213,
    "kind": "film",
    "spineNumber": 409,
    "title": "Days of Heaven",
    "director": "Terrence Malick",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/30367b17069d8330be212c4fb894eddd/lPoLbebM4chPnOP6nKAJ7iyCw0enhz_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/30367b17069d8330be212c4fb894eddd/lPoLbebM4chPnOP6nKAJ7iyCw0enhz_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/30367b17069d8330be212c4fb894eddd/lPoLbebM4chPnOP6nKAJ7iyCw0enhz_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/30367b17069d8330be212c4fb894eddd/lPoLbebM4chPnOP6nKAJ7iyCw0enhz_large.jpg",
    "officialUrl": "https://www.criterion.com/films/213-days-of-heaven",
    "spineColor": "#75552c",
    "titleZh": "天堂之日",
    "year": 1978,
    "country": "United States",
    "runtimeMinutes": 94,
    "colorMode": "Color",
    "synopsis": "Shot largely at magic hour by Néstor Almendros, Terrence Malick’s tragic pastoral follows a fugitive lover’s scheme on a Texas Panhandle wheat farm.",
    "languages": [
      "English"
    ]
  },
  "film-795": {
    "id": "film-795",
    "criterionId": 795,
    "kind": "film",
    "spineNumber": 349,
    "title": "Kicking and Screaming",
    "director": "Noah Baumbach",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/72a04d992e6b3851090778c7eca1c196/xhuxNVYn3OOfBFuHkk88LeeZQBlymM_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/72a04d992e6b3851090778c7eca1c196/xhuxNVYn3OOfBFuHkk88LeeZQBlymM_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/72a04d992e6b3851090778c7eca1c196/xhuxNVYn3OOfBFuHkk88LeeZQBlymM_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/72a04d992e6b3851090778c7eca1c196/xhuxNVYn3OOfBFuHkk88LeeZQBlymM_large.jpg",
    "officialUrl": "https://www.criterion.com/films/795-kicking-and-screaming",
    "spineColor": "#2b3d4a",
    "titleZh": "疯狂二十年华",
    "year": 1995,
    "country": "United States",
    "runtimeMinutes": 96,
    "colorMode": "Color",
    "synopsis": "Noah Baumbach’s sharp-tongued debut captures four recent college graduates reluctant to leave campus life and face adulthood.",
    "languages": [
      "English"
    ]
  },
  "film-2415": {
    "id": "film-2415",
    "criterionId": 2415,
    "kind": "film",
    "spineNumber": 498,
    "title": "Paisan",
    "director": "Roberto Rossellini",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/7b27c9719b8fe36e334fa0ba43910a0e/GwB3ma4IYcYsr5CZ4ZizQW0i0mxyxc_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/7b27c9719b8fe36e334fa0ba43910a0e/GwB3ma4IYcYsr5CZ4ZizQW0i0mxyxc_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/7b27c9719b8fe36e334fa0ba43910a0e/GwB3ma4IYcYsr5CZ4ZizQW0i0mxyxc_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/7b27c9719b8fe36e334fa0ba43910a0e/GwB3ma4IYcYsr5CZ4ZizQW0i0mxyxc_large.jpg",
    "officialUrl": "https://www.criterion.com/films/2415-paisan",
    "spineColor": "#2d2a26",
    "originalTitle": "Paisà",
    "titleZh": "游击队",
    "year": 1946,
    "country": "Italy",
    "runtimeMinutes": 124,
    "colorMode": "Black & White",
    "synopsis": "Six harrowing vignettes follow the Allied liberation up the Italian peninsula from Sicily to the Po Valley in Roberto Rossellini’s neorealist milestone.",
    "languages": [
      "Italian"
    ],
    "specialFeatures": [
      "Roberto Rossellini on PAISAN",
      "Adriano Aprà on PAISAN",
      "Rossellini at Rice University",
      "Into the Future"
    ]
  },
  "film-679": {
    "id": "film-679",
    "criterionId": 679,
    "kind": "film",
    "spineNumber": 276,
    "title": "The River",
    "director": "Jean Renoir",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/d99e1826fe75c9f0c3441d60a2406345/R3NvMs20QmDeqpqK16Zw8vMLBtBmfP_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/d99e1826fe75c9f0c3441d60a2406345/R3NvMs20QmDeqpqK16Zw8vMLBtBmfP_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/d99e1826fe75c9f0c3441d60a2406345/R3NvMs20QmDeqpqK16Zw8vMLBtBmfP_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/d99e1826fe75c9f0c3441d60a2406345/R3NvMs20QmDeqpqK16Zw8vMLBtBmfP_large.jpg",
    "officialUrl": "https://www.criterion.com/films/679-the-river",
    "spineColor": "#2c5448",
    "titleZh": "大河",
    "year": 1951,
    "country": "France / India / United States",
    "runtimeMinutes": 99,
    "colorMode": "Color",
    "synopsis": "Jean Renoir’s first color feature captures the sensory wonder of Bengal as three adolescent girls experience first love along the banks of the Ganges.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Jean Renoir on THE RIVER",
      "Martin Scorsese on THE RIVER",
      "Around the River",
      "Kenneth McEldowney on THE RIVER",
      "Jean Renoir: A Passage Through India"
    ]
  },
  "film-369": {
    "id": "film-369",
    "criterionId": 369,
    "kind": "film",
    "spineNumber": 309,
    "title": "Ugetsu",
    "director": "Kenji Mizoguchi",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/c66a1a1981439219be0c6124cebbf6ad/0mD8mQfefSRAootfVPdmKFCJcNK5rq_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/c66a1a1981439219be0c6124cebbf6ad/0mD8mQfefSRAootfVPdmKFCJcNK5rq_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/c66a1a1981439219be0c6124cebbf6ad/0mD8mQfefSRAootfVPdmKFCJcNK5rq_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/c66a1a1981439219be0c6124cebbf6ad/0mD8mQfefSRAootfVPdmKFCJcNK5rq_large.jpg",
    "officialUrl": "https://www.criterion.com/films/369-ugetsu",
    "spineColor": "#222930",
    "originalTitle": "Ugetsu monogatari",
    "titleZh": "雨月物语",
    "year": 1953,
    "country": "Japan",
    "runtimeMinutes": 96,
    "colorMode": "Black & White",
    "synopsis": "Kenji Mizoguchi weaves ghostly folklore and wartime tragedy in sixteenth-century Japan as two peasant men pursue wealth and samurai glory.",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "Commentary: Tony Rayns",
      "Masahiro Shinoda on UGETSU",
      "Tokuzo Tanaka on UGETSU",
      "Kazuo Miyagawa on UGETSU",
      "UGETSU Trailer",
      "UGETSU Spanish Trailer (Incomplete)"
    ]
  },
  "film-209": {
    "id": "film-209",
    "criterionId": 209,
    "kind": "film",
    "spineNumber": 98,
    "title": "L’avventura",
    "director": "Michelangelo Antonioni",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/28d6495a960ffeca7c74c5a56d6e36e2/f26v2AQ2lv4qS52sB63uNszRHHhBDp_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/28d6495a960ffeca7c74c5a56d6e36e2/f26v2AQ2lv4qS52sB63uNszRHHhBDp_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/28d6495a960ffeca7c74c5a56d6e36e2/f26v2AQ2lv4qS52sB63uNszRHHhBDp_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/28d6495a960ffeca7c74c5a56d6e36e2/f26v2AQ2lv4qS52sB63uNszRHHhBDp_large.jpg",
    "officialUrl": "https://www.criterion.com/films/209-l-avventura",
    "spineColor": "#25313d",
    "titleZh": "奇遇",
    "year": 1960,
    "country": "Italy / France",
    "runtimeMinutes": 144,
    "colorMode": "Black & White",
    "synopsis": "When a wealthy young woman vanishes on a rocky Mediterranean island, her lover and best friend drift into a haunting affair in Michelangelo Antonioni’s modernist breakthrough.",
    "originalTitle": "L'avventura",
    "languages": [
      "Italian"
    ],
    "specialFeatures": [
      "Commentary: Gene Youngblood",
      "Antonioni: Documents and Testimonials",
      "Jack Nicholson Reads “L’AVVENTURA: A Moral Adventure”",
      "Jack Nicholson Reads “Reflections on the Film Actor”",
      "Jack Nicholson on Michelangelo Antonioni",
      "Olivier Assayas on L’AVVENTURA",
      "The Restraint of L’AVVENTURA"
    ]
  },
  "film-687": {
    "id": "film-687",
    "criterionId": 687,
    "kind": "film",
    "spineNumber": 228,
    "title": "Salvatore Giuliano",
    "director": "Francesco Rosi",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/7e75c5b26d08e3221c6824608e9527fe/CzQiBBa54ctX3HbVQRMP3oFadHMzXI_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/7e75c5b26d08e3221c6824608e9527fe/CzQiBBa54ctX3HbVQRMP3oFadHMzXI_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/7e75c5b26d08e3221c6824608e9527fe/CzQiBBa54ctX3HbVQRMP3oFadHMzXI_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/7e75c5b26d08e3221c6824608e9527fe/CzQiBBa54ctX3HbVQRMP3oFadHMzXI_large.jpg",
    "officialUrl": "https://www.criterion.com/films/687-salvatore-giuliano",
    "spineColor": "#302c28",
    "titleZh": "萨尔瓦托雷·朱利亚诺",
    "year": 1962,
    "country": "Italy",
    "runtimeMinutes": 123,
    "colorMode": "Black & White",
    "synopsis": "Francesco Rosi investigates the mysterious death of a real-life Sicilian separatist bandit in a pioneering, kaleidoscopic political thriller.",
    "languages": [
      "Italian"
    ],
    "specialFeatures": [
      "Commentary: Peter Cowie",
      "Witness to the Times",
      "Il cineasta e il labirinto",
      "Italian Newsreel"
    ]
  },
  "film-239": {
    "id": "film-239",
    "criterionId": 239,
    "kind": "film",
    "spineNumber": 171,
    "title": "Contempt",
    "director": "Jean-Luc Godard",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/cae208f094ecebe309725be4da77fc6a/2BtyOBtJSRO3DebbEvm5h4sRnya54Z_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/cae208f094ecebe309725be4da77fc6a/2BtyOBtJSRO3DebbEvm5h4sRnya54Z_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/cae208f094ecebe309725be4da77fc6a/2BtyOBtJSRO3DebbEvm5h4sRnya54Z_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/cae208f094ecebe309725be4da77fc6a/2BtyOBtJSRO3DebbEvm5h4sRnya54Z_large.jpg",
    "officialUrl": "https://www.criterion.com/films/239-contempt",
    "spineColor": "#1e4b7a",
    "originalTitle": "Le mépris",
    "titleZh": "蔑视",
    "year": 1963,
    "country": "France / Italy",
    "runtimeMinutes": 103,
    "colorMode": "Color",
    "synopsis": "Brigitte Bardot, Michel Piccoli, Jack Palance, and Fritz Lang collide on a Capri Odyssey shoot in Jean-Luc Godard’s widescreen study of cinema and estrangement.",
    "languages": [
      "French"
    ]
  },
  "film-1428": {
    "id": "film-1428",
    "criterionId": 1428,
    "kind": "film",
    "spineNumber": 472,
    "title": "Pigs and Battleships",
    "director": "Shohei Imamura",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/955f6f5f61b98e8a440adbaff6544904/Pg6ZGiA0S3eXXGhlqVdh9PGdQtPvUw_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/955f6f5f61b98e8a440adbaff6544904/Pg6ZGiA0S3eXXGhlqVdh9PGdQtPvUw_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/955f6f5f61b98e8a440adbaff6544904/Pg6ZGiA0S3eXXGhlqVdh9PGdQtPvUw_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/955f6f5f61b98e8a440adbaff6544904/Pg6ZGiA0S3eXXGhlqVdh9PGdQtPvUw_large.jpg",
    "officialUrl": "https://www.criterion.com/films/1428-pigs-and-battleships",
    "spineColor": "#2d2a29",
    "originalTitle": "Buta to gunkan",
    "titleZh": "猪与军舰",
    "year": 1961,
    "country": "Japan",
    "runtimeMinutes": 108,
    "colorMode": "Black & White",
    "synopsis": "Shohei Imamura’s raucous black comedy captures small-time yakuza hustlers and dreamers in the shadow of an American naval base in Yokosuka.",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "Spotlight on Japanese Noir",
      "Tony Rayns on PIGS AND BATTLESHIPS"
    ]
  },
  "film-1430": {
    "id": "film-1430",
    "criterionId": 1430,
    "kind": "film",
    "spineNumber": 473,
    "title": "The Insect Woman",
    "director": "Shohei Imamura",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/a0ee213bcd52a61768546b6f50b49e93/oUj4Rhj3eltZ2KJezVL8MqVJVtmf8S_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/a0ee213bcd52a61768546b6f50b49e93/oUj4Rhj3eltZ2KJezVL8MqVJVtmf8S_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/a0ee213bcd52a61768546b6f50b49e93/oUj4Rhj3eltZ2KJezVL8MqVJVtmf8S_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/a0ee213bcd52a61768546b6f50b49e93/oUj4Rhj3eltZ2KJezVL8MqVJVtmf8S_large.jpg",
    "officialUrl": "https://www.criterion.com/films/1430-the-insect-woman",
    "spineColor": "#282c26",
    "originalTitle": "Nippon konchuki",
    "titleZh": "日本昆虫记",
    "year": 1963,
    "country": "Japan",
    "runtimeMinutes": 123,
    "colorMode": "Black & White",
    "synopsis": "Shohei Imamura chronicles the fierce survival instinct of a rural Japanese woman navigating decades of twentieth-century social upheaval.",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "Shohei Imamura on THE INSECT WOMAN",
      "Tony Rayns on THE INSECT WOMAN"
    ]
  },
  "film-1431": {
    "id": "film-1431",
    "criterionId": 1431,
    "kind": "film",
    "spineNumber": 474,
    "title": "Intentions of Murder",
    "director": "Shohei Imamura",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/657702e01ca689b19768581b747e97e9/lBbqkEWi0j71pgETSpwoMhEHQH5J5l_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/657702e01ca689b19768581b747e97e9/lBbqkEWi0j71pgETSpwoMhEHQH5J5l_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/657702e01ca689b19768581b747e97e9/lBbqkEWi0j71pgETSpwoMhEHQH5J5l_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/657702e01ca689b19768581b747e97e9/lBbqkEWi0j71pgETSpwoMhEHQH5J5l_large.jpg",
    "officialUrl": "https://www.criterion.com/films/1431-intentions-of-murder",
    "spineColor": "#3e2226",
    "originalTitle": "Akai satsui",
    "titleZh": "赤色杀意",
    "year": 1964,
    "country": "Japan",
    "runtimeMinutes": 150,
    "colorMode": "Black & White",
    "synopsis": "A meek housewife quietly asserts her own defiant agency after a traumatic intrusion in Shohei Imamura’s psychologically daring drama.",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "Shohei Imamura on INTENTIONS OF MURDER",
      "Tony Rayns on INTENTIONS OF MURDER"
    ]
  },
  "film-971": {
    "id": "film-971",
    "criterionId": 971,
    "kind": "film",
    "spineNumber": 456,
    "title": "The Taking of Power by Louis XIV",
    "director": "Roberto Rossellini",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/75117c638947b0896701c55dc48761f9/sXgCyvCMQaO4yztTFQ1oy44RQLWyFs_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/75117c638947b0896701c55dc48761f9/sXgCyvCMQaO4yztTFQ1oy44RQLWyFs_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/75117c638947b0896701c55dc48761f9/sXgCyvCMQaO4yztTFQ1oy44RQLWyFs_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/75117c638947b0896701c55dc48761f9/sXgCyvCMQaO4yztTFQ1oy44RQLWyFs_large.jpg",
    "officialUrl": "https://www.criterion.com/films/971-the-taking-of-power-by-louis-xiv",
    "spineColor": "#694a28",
    "originalTitle": "La prise de pouvoir par Louis XIV",
    "titleZh": "路易十四的崛起",
    "year": 1966,
    "country": "France",
    "runtimeMinutes": 100,
    "colorMode": "Color",
    "synopsis": "Roberto Rossellini’s lucid historical drama reveals how young King Louis XIV consolidated absolute monarchy through spectacle and fashion at Versailles.",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Beyond the Costume Picture: THE TAKING OF POWER BY LOUIS XIV"
    ]
  },
  "film-860": {
    "id": "film-860",
    "criterionId": 860,
    "kind": "film",
    "spineNumber": 452,
    "title": "The Spy Who Came in from the Cold",
    "director": "Martin Ritt",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/16a780fa46a7d4ec58d29cba5b304524/ciTMvYytYqmBFhcwmOppTZZ8iMI2WQ_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/16a780fa46a7d4ec58d29cba5b304524/ciTMvYytYqmBFhcwmOppTZZ8iMI2WQ_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/16a780fa46a7d4ec58d29cba5b304524/ciTMvYytYqmBFhcwmOppTZZ8iMI2WQ_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/16a780fa46a7d4ec58d29cba5b304524/ciTMvYytYqmBFhcwmOppTZZ8iMI2WQ_large.jpg",
    "officialUrl": "https://www.criterion.com/films/860-the-spy-who-came-in-from-the-cold",
    "spineColor": "#24272c",
    "titleZh": "柏林谍影",
    "year": 1965,
    "country": "United Kingdom",
    "runtimeMinutes": 112,
    "colorMode": "Black & White",
    "synopsis": "Richard Burton delivers an unforgettable performance as a weary British intelligence agent drawn into a labyrinthine Cold War deception.",
    "languages": [
      "English"
    ]
  },
  "film-1426": {
    "id": "film-1426",
    "criterionId": 1426,
    "kind": "film",
    "spineNumber": 475,
    "title": "The Friends of Eddie Coyle",
    "director": "Peter Yates",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/4b7b707e5d1ca031e64894a0f7664f56/Ih7c7WkDI5YcytMafpe83E30nVygJD_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/4b7b707e5d1ca031e64894a0f7664f56/Ih7c7WkDI5YcytMafpe83E30nVygJD_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/4b7b707e5d1ca031e64894a0f7664f56/Ih7c7WkDI5YcytMafpe83E30nVygJD_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/4b7b707e5d1ca031e64894a0f7664f56/Ih7c7WkDI5YcytMafpe83E30nVygJD_large.jpg",
    "officialUrl": "https://www.criterion.com/films/1426-the-friends-of-eddie-coyle",
    "spineColor": "#3a2f29",
    "titleZh": "埃迪·科伊尔的朋友们",
    "year": 1973,
    "country": "United States",
    "runtimeMinutes": 102,
    "colorMode": "Color",
    "synopsis": "Robert Mitchum gives a late-career masterclass as an aging Boston gunrunner trapped between federal agents and his own underworld associates.",
    "languages": [
      "English"
    ]
  },
  "film-591": {
    "id": "film-591",
    "criterionId": 591,
    "kind": "film",
    "spineNumber": 434,
    "title": "Classe tous risques",
    "director": "Claude Sautet",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/3f28d014b223b0063e0ffbac9b3a0b00/F45VXUQYfZ9ntsCZ0L6e7bqo3XfU7Z_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/3f28d014b223b0063e0ffbac9b3a0b00/F45VXUQYfZ9ntsCZ0L6e7bqo3XfU7Z_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/3f28d014b223b0063e0ffbac9b3a0b00/F45VXUQYfZ9ntsCZ0L6e7bqo3XfU7Z_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/3f28d014b223b0063e0ffbac9b3a0b00/F45VXUQYfZ9ntsCZ0L6e7bqo3XfU7Z_large.jpg",
    "officialUrl": "https://www.criterion.com/films/591-classe-tous-risques",
    "spineColor": "#262c36",
    "titleZh": "一切从头开始",
    "year": 1960,
    "country": "France / Italy",
    "runtimeMinutes": 108,
    "colorMode": "Black & White",
    "synopsis": "Lino Ventura and Jean-Paul Belmondo star in Claude Sautet’s taut, deeply humane gangster thriller about loyalty on the run.",
    "languages": [
      "French"
    ]
  },
  "film-2337": {
    "id": "film-2337",
    "criterionId": 2337,
    "kind": "film",
    "spineNumber": 534,
    "title": "L’enfance nue",
    "director": "Maurice Pialat",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/2e0eb89f070c18c1adf8c0753d9c9589/84eqNAtUnzQIuIbrPq78uwqeOM7nx9_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/2e0eb89f070c18c1adf8c0753d9c9589/84eqNAtUnzQIuIbrPq78uwqeOM7nx9_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/2e0eb89f070c18c1adf8c0753d9c9589/84eqNAtUnzQIuIbrPq78uwqeOM7nx9_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/2e0eb89f070c18c1adf8c0753d9c9589/84eqNAtUnzQIuIbrPq78uwqeOM7nx9_large.jpg",
    "officialUrl": "https://www.criterion.com/films/2337-l-enfance-nue",
    "spineColor": "#3a3832",
    "titleZh": "赤裸的童年",
    "year": 1968,
    "country": "France",
    "runtimeMinutes": 83,
    "colorMode": "Color",
    "synopsis": "Maurice Pialat’s unsentimental debut observes a restless ten-year-old foster child shuttling between families in northern France.",
    "originalTitle": "L'Enfance nue",
    "languages": [
      "French"
    ],
    "specialFeatures": [
      "Rachel Kushner on L'ENFANCE NUE",
      "Autour de \"L’enfance nue\"",
      "Kent Jones on L’ENFANCE NUE",
      "Maurice Pialat on L’ENFANCE NUE",
      "Arlette Langmann and Patrick Grandperret on L’ENFANCE NUE",
      "L’amour existe"
    ]
  },
  "film-588": {
    "id": "film-588",
    "criterionId": 588,
    "kind": "film",
    "spineNumber": 432,
    "title": "Mishima: A Life in Four Chapters",
    "director": "Paul Schrader",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/d7d2cc1ca3a9564093ad17f390a1472e/SD2zJgkpw48fYDV15DU2gFI98ZyTgj_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/d7d2cc1ca3a9564093ad17f390a1472e/SD2zJgkpw48fYDV15DU2gFI98ZyTgj_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/d7d2cc1ca3a9564093ad17f390a1472e/SD2zJgkpw48fYDV15DU2gFI98ZyTgj_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/d7d2cc1ca3a9564093ad17f390a1472e/SD2zJgkpw48fYDV15DU2gFI98ZyTgj_large.jpg",
    "officialUrl": "https://www.criterion.com/films/588-mishima-a-life-in-four-chapters",
    "spineColor": "#8c6929",
    "titleZh": "三岛由纪夫传",
    "year": 1985,
    "country": "United States / Japan",
    "runtimeMinutes": 120,
    "colorMode": "Color / B&W",
    "synopsis": "Paul Schrader interweaves Yukio Mishima’s final day with stylized theatrical stagings of his novels, scored by Philip Glass.",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "Commentary: Paul Schrader and Alan Poul",
      "Paul Schrader: Man in a Room",
      "Richard Linklater on MISHIMA: A LIFE IN FOUR CHAPTERS",
      "Making MISHIMA",
      "Producing MISHIMA",
      "Chieko Schrader on MISHIMA: A LIFE IN FOUR CHAPTERS",
      "John Nathan and Donald Richie on Yukio Mishima",
      "Mishima on Mishima"
    ]
  },
  "film-1076": {
    "id": "film-1076",
    "criterionId": 1076,
    "kind": "film",
    "spineNumber": 459,
    "title": "The Exterminating Angel",
    "director": "Luis Buñuel",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/cda5446e826e520f328e997ad815c538/1EcnbVyDTbLAxNURdk0Y8bnIojE1pY_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/cda5446e826e520f328e997ad815c538/1EcnbVyDTbLAxNURdk0Y8bnIojE1pY_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/cda5446e826e520f328e997ad815c538/1EcnbVyDTbLAxNURdk0Y8bnIojE1pY_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/cda5446e826e520f328e997ad815c538/1EcnbVyDTbLAxNURdk0Y8bnIojE1pY_large.jpg",
    "officialUrl": "https://www.criterion.com/films/1076-the-exterminating-angel",
    "spineColor": "#29262c",
    "originalTitle": "El ángel exterminador",
    "titleZh": "泯灭天使",
    "year": 1962,
    "country": "Mexico",
    "runtimeMinutes": 93,
    "colorMode": "Black & White",
    "synopsis": "Wealthy dinner guests find themselves inexplicably unable to leave a lavish drawing room in Luis Buñuel’s biting surrealist satire.",
    "languages": [
      "Spanish"
    ],
    "specialFeatures": [
      "Silvia Pinal on Luis Buñuel",
      "Arturo Ripstein on THE EXTERMINATING ANGEL"
    ]
  },
  "film-1285": {
    "id": "film-1285",
    "criterionId": 1285,
    "kind": "film",
    "spineNumber": 469,
    "title": "The Hit",
    "director": "Stephen Frears",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/caeee2c666793a23cd9f2c4f29fd4bb8/LgodjHWt1FgiEQnm9q4aKgwjl9Mf8Q_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/caeee2c666793a23cd9f2c4f29fd4bb8/LgodjHWt1FgiEQnm9q4aKgwjl9Mf8Q_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/caeee2c666793a23cd9f2c4f29fd4bb8/LgodjHWt1FgiEQnm9q4aKgwjl9Mf8Q_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/caeee2c666793a23cd9f2c4f29fd4bb8/LgodjHWt1FgiEQnm9q4aKgwjl9Mf8Q_large.jpg",
    "officialUrl": "https://www.criterion.com/films/1285-the-hit",
    "spineColor": "#633824",
    "titleZh": "撞车",
    "year": 1984,
    "country": "United Kingdom",
    "runtimeMinutes": 98,
    "colorMode": "Color",
    "synopsis": "Terence Stamp, John Hurt, and Tim Roth embark on an existential road trip across Spain after a decade-old gangster betrayal catches up with an informant.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Commentary: Stephen Frears, John Hurt, Tim Roth, Peter Prince, and Mick Audsley"
    ]
  },
  "film-27871": {
    "id": "film-27871",
    "criterionId": 27871,
    "kind": "film",
    "spineNumber": 591,
    "title": "12 Angry Men",
    "director": "Sidney Lumet",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/52d04b1177f128f29d27ec6dbaa5d311/dNXcCSgsZzxlAzK4pbnHCZKlijRbmv_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/52d04b1177f128f29d27ec6dbaa5d311/dNXcCSgsZzxlAzK4pbnHCZKlijRbmv_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/52d04b1177f128f29d27ec6dbaa5d311/dNXcCSgsZzxlAzK4pbnHCZKlijRbmv_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/52d04b1177f128f29d27ec6dbaa5d311/dNXcCSgsZzxlAzK4pbnHCZKlijRbmv_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27871-12-angry-men",
    "spineColor": "#262930",
    "titleZh": "十二怒汉",
    "year": 1957,
    "country": "United States",
    "runtimeMinutes": 96,
    "colorMode": "Black & White",
    "synopsis": "Henry Fonda plays the lone dissenting juror urging eleven peers to look past prejudice and examine reasonable doubt on a sweltering New York afternoon.",
    "languages": [
      "English"
    ]
  },
  "film-744": {
    "id": "film-744",
    "criterionId": 744,
    "kind": "film",
    "spineNumber": 303,
    "title": "Bad Timing",
    "director": "Nicolas Roeg",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/7bf78cd08a9162b633aa991245aeefd1/AckPHYCQJF9q9fcWiMHwL2a0WPlNY1_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/7bf78cd08a9162b633aa991245aeefd1/AckPHYCQJF9q9fcWiMHwL2a0WPlNY1_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/7bf78cd08a9162b633aa991245aeefd1/AckPHYCQJF9q9fcWiMHwL2a0WPlNY1_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/7bf78cd08a9162b633aa991245aeefd1/AckPHYCQJF9q9fcWiMHwL2a0WPlNY1_large.jpg",
    "officialUrl": "https://www.criterion.com/films/744-bad-timing",
    "spineColor": "#3b2333",
    "titleZh": "性昏迷",
    "year": 1980,
    "country": "United Kingdom",
    "runtimeMinutes": 123,
    "colorMode": "Color",
    "synopsis": "Nicolas Roeg fractures time to dissect a destructive Vienna romance between an American psychoanalyst and a free-spirited woman.",
    "languages": [
      "English"
    ],
    "specialFeatures": [
      "Trade Secrets: Nicolas Roeg and Jeremy Thomas",
      "Theresa Russell on BAD TIMING",
      "BAD TIMING Deleted Scenes"
    ]
  },
  "film-27512": {
    "id": "film-27512",
    "criterionId": 27512,
    "kind": "film",
    "spineNumber": 535,
    "title": "Merry Christmas Mr. Lawrence",
    "director": "Nagisa Oshima",
    "formats": [
      {
        "format": "Blu-ray",
        "discs": 1
      }
    ],
    "primaryFormat": "Blu-ray",
    "caseThickness": "standard-14mm",
    "posterUrl": "https://images.criterion.com/films/c001b5fea06b5d20070d9460186f5fcc/E87js9pkGDYnXsgoQypgYqyAvKy1j4_large.jpg",
    "posterMediumUrl": "https://images.criterion.com/films/c001b5fea06b5d20070d9460186f5fcc/E87js9pkGDYnXsgoQypgYqyAvKy1j4_medium.jpg",
    "posterSmallUrl": "https://images.criterion.com/films/c001b5fea06b5d20070d9460186f5fcc/E87js9pkGDYnXsgoQypgYqyAvKy1j4_small.jpg",
    "posterFallbackS3Url": "https://s3.amazonaws.com/criterion-production/films/c001b5fea06b5d20070d9460186f5fcc/E87js9pkGDYnXsgoQypgYqyAvKy1j4_large.jpg",
    "officialUrl": "https://www.criterion.com/films/27512-merry-christmas-mr-lawrence",
    "spineColor": "#293b36",
    "titleZh": "圣诞快乐，劳伦斯先生",
    "year": 1983,
    "country": "United Kingdom / Japan",
    "runtimeMinutes": 123,
    "colorMode": "Color",
    "synopsis": "David Bowie, Ryuichi Sakamoto, Takeshi Kitano, and Tom Conti star in Nagisa Oshima’s charged drama of cultural clash inside a 1942 Java POW camp.",
    "originalTitle": "戦場のメリークリスマス",
    "languages": [
      "Japanese"
    ],
    "specialFeatures": [
      "MERRY CHRISTMAS MR. LAWRENCE Edition Intro",
      "The Oshima Gang",
      "MERRY CHRISTMAS MR. LAWRENCE: On the Screenplay",
      "MERRY CHRISTMAS MR. LAWRENCE: On Location",
      "Ryuichi Sakamoto on MERRY CHRISTMAS MR. LAWRENCE",
      "Hasten Slowly"
    ]
  }
};

export const ARCHIVE_METADATA: CriterionCatalog['archiveMetadata'] = {
  "totalOfficialClosetPicks": 439,
  "totalOfficialTop10Lists": 274,
  "mvpListsCount": 713,
  "mvpUniqueFilmsCount": 1207,
  "mvpTotalPicksCount": 6551
};

export const ARCHIVE_ROLES: RoleFacetSummary[] = [
  {
    "role": "Director",
    "roleZh": "导演",
    "count": 257
  },
  {
    "role": "Actor",
    "roleZh": "演员",
    "count": 151
  },
  {
    "role": "Filmmaker & Artist",
    "roleZh": "影人与艺术家",
    "count": 101
  },
  {
    "role": "Actor & Director",
    "roleZh": "演员与导演",
    "count": 92
  },
  {
    "role": "Musician & Composer",
    "roleZh": "音乐人与作曲",
    "count": 45
  },
  {
    "role": "Writer & Critic",
    "roleZh": "作家与影评人",
    "count": 30
  },
  {
    "role": "Artist & Designer",
    "roleZh": "艺术家与设计师",
    "count": 20
  },
  {
    "role": "Director & Designer",
    "roleZh": "导演与设计师",
    "count": 17
  }
];

export const FEATURED_CATALOG: CriterionCatalog = {
  filmsById: FEATURED_FILMS_BY_ID,
  lists: FEATURED_LISTS,
  archiveMetadata: ARCHIVE_METADATA,
};
