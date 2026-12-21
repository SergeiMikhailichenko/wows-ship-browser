import { describe, expect, it } from 'vitest';
import { setActivePinia, createPinia } from 'pinia';
import type { Ship } from '@/types/ships';

import { useShipsStore } from '@/stores/shipsStore.ts';

describe('Ships Store', () => {
     const mockShips: Ship[] = [
        {
            "level": 5,
            "name": "PASD505_Hill",
            "icons": {
                "local_contour": "gui/ship_bars/PASD505_h_bg.png",
                "contour_alive": "vehicle/contour_alive/PASD505_62e29247f3697cc741eb3d401abc845d10551fd33155dd70fe3e569d22ec9b83.png",
                "medium": "vehicle/medium/PASD505_c55a77233fc224bf6cf978b593a1efe99d2aec62b1c40840755e3888ea89da7c.png",
                "default": "vehicle/small/PASD505_6e5d7f1db6cc0b3fedfb48455a8babe6454907a79f8d6b6767d19cde739273a6.png",
                "local_small": "gui/ship_previews/PASD505.png",
                "contour_dead": "vehicle/contour_dead/PASD505_ddeebdbcd7ef1bca4949d68ed2c26610999602a9582b75df1da7a2e292dfd90a.png",
                "large": "vehicle/large/PASD505_d69732786e89823aeba08aa9177e9e209ae413bad09a4c54905afe4f2d850dbe.png",
                "local_contour_dead": "gui/ship_dead_icons/PASD505.png",
                "local_contour_alive": "gui/ship_icons/PASD505.png",
                "small": "vehicle/small/PASD505_6e5d7f1db6cc0b3fedfb48455a8babe6454907a79f8d6b6767d19cde739273a6.png",
                "contour": "vehicle/contour/PASD505_b16401bed000c4ce195a21c07bad3bb9ba5a489d26001263f8832cdd6a9f391c.png"
            },
            "tags": [
                "Destroyer",
                "special",
                "uiPremium",
                "canRent",
                "sellable"
            ],
            "localization": {
                "shortmark": {
                    "ru": "Hill",
                    "fr": "Hill",
                    "en": "Hill",
                    "nl": "Hill",
                    "th": "Hill",
                    "pt_br": "Hill",
                    "zh_cn": "希尔",
                    "ko": "Hill",
                    "de": "Hill",
                    "tr": "Hill",
                    "it": "Hill",
                    "zh_sg": "希尔",
                    "uk": "Hill",
                    "es": "Hill",
                    "cs": "Hill",
                    "es_mx": "Hill",
                    "ja": "Hill",
                    "pl": "Hill",
                    "zh_tw": "Hill"
                },
                "description": {
                    "ru": "Одним из вариантов корабля, совмещающего черты эсминца и крейсера, был предэскизный проект лидера эсминцев с водоизмещением 1525 т. Корабль должен был иметь паровые турбины с редуктором, а вооружение должны были составлять пять 127-мм орудий. Предэскизный проект был предложен для проработки компании Bath Iron Works, но та не проявила особого интереса, после чего командование ВМС США переключило внимание на проект 2200-тонного лидера.",
                    "fr": "L'un des modèles de navires visant à combiner les caractéristiques d'un destroyer et d'un croiseur était un avant-projet de destroyer conducteur de flottille avec un déplacement de 1 525 tonnes. Le navire devait disposer de turbines à vapeur avec une boîte de vitesse, et son armement devait inclure cinq canons de 127 mm. Les ébauches furent proposées à l'entreprise Bath Iron Works, mais ils ne furent pas spécialement intéressés, le haut commandement de l'US Navy décida donc de se tourner vers le projet de conducteur de 2 200 tonnes.",
                    "en": "One of the ship designs meant to combine the features of both a destroyer and a cruiser was the preliminary design project of a destroyer leader with a displacement of 1,525 tons. The ship was supposed to have steam turbines with a gearbox, and her armament was to include five 127 mm guns. The predraft project was offered to the Bath Iron Works company, but the latter didn't show much interest, so the U.S. High Navy Command turned its attention to the 2,200-ton leader project.",
                    "nl": "Een van de ontwerpen die de eigenschappen van een kruiser en torpedobootjager moest combineren, was het voorontwerp van een torpedobootjagerleider met een waterverplaatsing van 1525 ton. Het schip zou stoomturbines met een versnellingsbak krijgen, en zijn bewapening zou uit vijf stuks 127 mm geschut bestaan. Het conceptontwerp werd aan Bath Iron Works aangeboden, maar dit bedrijf toonde weinig interesse, waardoor het opperbevel van de U.S. Navy zijn pijlen op het 2200 ton wegende leiderproject richtte.",
                    "th": "หนึ่งในการออกแบบที่ต้องการรวมคุณลักษณะของทั้งเรือพิฆาตและเรือลาดตระเวนนั้นเป็นการออกแบบเบื้องต้นของเรือพิฆาตนำที่มีระวางขับ 1,525 ตัน เรือลำนี้มุ่งหมายให้ใช้กังหันไอน้ำที่มีระบบเฟืองทดและติดตั้งอาวุธที่รวมไปถึงปืน 127 มม.ห้ากระบอก โครงการแบบร่างเบื้องต้นได้ถูกเสนอให้กับบริษัท Bath Iron Works แต่ก็ไม่ได้รับความสนใจมากนักทำให้ฝ่ายเสนาธิการกองทัพเรือสหรัฐฯ มุ่งความสนใจกับเรือนำขนาด 2,200 ตันแทน",
                    "pt_br": "Um dos designs de navios destinados a combinar as características de um contratorpedeiro e um cruzador foi o projeto preliminar de um contratorpedeiro líder com um deslocamento de 1.525 toneladas. O navio deveria ter turbinas a vapor com caixa de engrenagens e seu armamento deveria incluir cinco canhões de 127 mm. O projeto preliminar foi oferecido à empresa Bath Iron Works, mas esta não demonstrou muito interesse, então o Comando da Marinha dos EUA voltou sua atenção para o projeto líder de 2.200 toneladas.",
                    "zh_cn": "其中一个旨在结合驱逐舰和巡洋舰特点的舰艇设计是排水量为1525吨的驱逐领舰的初步设计项目。该舰本应该有带齿轮箱的蒸汽涡轮机，且武器装备包括5门127毫米的火炮。该预案被提供给钢铁厂公司，但后者没有表现出太大的兴趣，之后M系海军司令部将注意力转向2200吨的领舰项目。",
                    "ko": "구축함과 순양함의 특징을 동시에 갖춘 군함을 설계하는 과정에서 1,525톤의 배수량을 갖춘 선도구축함 예비 설계 기획이 제시되었다. 해당 군함은 기어박스가 포함된 증기 터빈을 탑재하고 무장으로 127mm 함포 5문을 장착할 예정이었다. 해당 기획은 예비 초안 단계에 Bath Iron Works 사에 제안되었지만, 큰 관심을 끌지는 못하였다. 이후 미 해군 사령부는 2,200톤급 선도구축함 기획에 집중하였다.",
                    "de": "Einer der Entwürfe sah vor, die Eigenschaften eines Zerstörers mit denen eines Kreuzers zu kombinieren. Es war das vorläufige Entwurfsprojekt für einen Zerstörerflottillenführer mit einer Verdrängung von 1525 Tonnen. Das Schiff sollte Dampfturbinen mit einem Getriebe sowie eine Bewaffnung aus fünf 127-mm-Geschützen erhalten. Der Vorentwurf des Projekts wurde dem Unternehmen Bath Iron Works angeboten, das aber nur wenig Interesse daran zeigte, sodass das Oberkommando der US Navy seine Aufmerksamkeit dem Projekt mit dem 2200-Tonnen-Flottillenführer zuwandte.",
                    "tr": "Muhrip ile kruvazör özelliklerini birleştirmeyi amaçlayan gemi tasarımlarından biri de 1.525 ton deplasmanı olan bir muhrip lideri için ön tasarım projesiydi. Geminin vitesli buhar türbinleri olacaktı, silahları ise beş adet 127 mm'lik toptan oluşacaktı. Ön taslak proje Bath Iron Works şirketine teklif edilmişti ancak bu şirket ilgi göstermediği için ABD Donanması Başkomutanlığı dikkatini 2.200 tonluk lider projesine çevirdi.",
                    "it": "Uno dei progetti navali destinati a combinare le caratteristiche di un cacciatorpediniere con quelle di un incrociatore, era il progetto preliminare di un cacciatorpediniere conduttore con un dislocamento di 1.525 tonnellate. La nave doveva avere turbine a vapore con una trasmissione, e il suo armamento doveva includere cinque cannoni da 127 mm. Il progetto preliminare è stato offerto alla società Bath Iron Works, ma quest'ultima non ha mostrato molto interesse, quindi l'Alto Comando della Marina dell'U.S. Navy ha rivolto la propria attenzione al progetto di conduttore da 2.200 tonnellate.",
                    "zh_sg": "其中一项战舰设计旨在结合驱逐舰和巡洋舰特点，即排水量为1,525吨的驱逐领舰的初步方案。这艘战舰应配备蒸汽涡轮机和变速箱，而武器则包括5门127毫米火炮。巴斯钢铁厂公司收到方案初稿后，并未表现出太大的兴趣，因此美国海军最高司令部将注意力转向了2,200吨的领舰项目。",
                    "uk": "Одним із варіантів корабля, що поєднує риси есмінця та крейсера, був передескізний проєкт лідера есмінців з водотоннажністю 1 525 т. Корабель повинен був мати парові турбіни з редуктором, а озброєння мали складати п'ять 127-мм гармат. Передескізний проєкт був запропонований для опрацювання компанії Bath Iron Works, але та не виявила особливого інтересу, після чого командування ВМС США спрямувало увагу на проєкт 2 200-тонного лідера.",
                    "es": "Uno de los diseños de barco ideados para combinar las características de un destructor y un crucero fue el proyecto de diseño preliminar de un destructor de escuadra con un desplazamiento de 1525 toneladas. Estaba previsto que el barco tuviera turbinas de vapor con una caja de cambios marina, y su armamento debía incluir cinco cañones de 127 mm. El proyecto de borrador preliminar se ofreció a la empresa Bath Iron Works, pero esta no mostró mucho interés, así que el Alto Mando de la Armada de EE. UU. centró su atención en el proyecto del destructor de escuadra de 2200 toneladas.",
                    "cs": "Jedním z návrhů lodi, která v sobě měla kombinovat vlastnosti torpédoborce a křižníku, byl předběžný konstrukční návrh vůdce flotily torpédoborců o výtlaku 1 525 tun. Loď měla disponovat parními turbínami s převodovkou a součástí její výzbroje mělo být pět 127mm děl. Předběžný projekt byl nabídnut společnosti Bath Iron Works, která o něj ovšem neprojevila příliš velký zájem, načež vrchní velení amerického námořnictva zaměřilo svou pozornost na projekt vůdce flotily o výtlaku 2 200 tun.",
                    "es_mx": "Uno de los diseños de barcos destinados a combinar las características de un destructor y un crucero fue el proyecto de diseño preliminar de un destructor líder con un desplazamiento de 1525 toneladas. Se suponía que el barco tendría turbinas de vapor con una caja de cambios, y su armamento debía incluir cinco cañones de 127 mm. El proyecto preliminar se ofreció a la empresa Bath Iron Works, pero esta última no mostró mucho interés, por lo que el Alto Mando de la Armada de los EE. UU. centró su atención en el proyecto líder de 2200 toneladas.",
                    "ja": "駆逐艦と巡洋艦の両方の特徴を組み合わせた艦艇の設計案の 1 つが、排水量 1,525 トンの嚮導駆逐艦の予備設計プロジェクトでした。本案にはギアボックス付きの蒸気タービンが搭載され、兵装には 5 門の 127 mm 砲が含まれる予定でした。これを具現化したのがこのヒルです。この予備設計プロジェクトはバス鉄工所に提案されましたが、バス鉄工所はあまり興味を示さなかったため、アメリカ海軍最高司令部は 2,200 トンの嚮導駆逐艦プロジェクトに興味を移しました。",
                    "pl": "Jeden z projektów okrętu, który łączył cechy niszczyciela i krążownika, był wstępnym projektem lidera niszczycieli o wyporności 1525 ton. Okręt miał być wyposażony w turbiny parowe, skrzynię biegów oraz uzbrojenie w postaci pięciu dział kal. 127 mm. Wstępny projekt został zaproponowany firmie Bath Iron Works, ale ta nie wykazała dużego zainteresowania, dlatego Dowództwo Naczelne US Navy zwróciło uwagę na projekt lidera o wyporności 2200 ton.",
                    "zh_tw": "1,525 噸排水量的驅逐領導艦的初步設計計畫，是旨在結合驅逐艦和巡洋艦特徵的其中一種艦艇設計。此艦艇預計使用帶有變速箱的蒸汽渦輪，她的武器包含了五門 127 毫米火炮。巴斯鋼鐵廠公司收到此計畫草案初稿時並未展現多大興趣，因此美國海軍最高指揮部將注意力轉向了 2,200 噸級的領導艦計畫。"
                },
                "mark": {
                    "ru": "Hill",
                    "fr": "Hill",
                    "en": "Hill",
                    "nl": "Hill",
                    "th": "Hill",
                    "pt_br": "Hill",
                    "zh_cn": "希尔",
                    "ko": "Hill",
                    "de": "Hill",
                    "tr": "Hill",
                    "it": "Hill",
                    "zh_sg": "希尔",
                    "uk": "Hill",
                    "es": "Hill",
                    "cs": "Hill",
                    "es_mx": "Hill",
                    "ja": "Hill",
                    "pl": "Hill",
                    "zh_tw": "Hill"
                }
            },
            "nation": "usa"
        },
         {
            "level": 7,
            "name": "PASB707_California",
            "icons": {
                "local_contour": "gui/ship_bars/PASB707_h_bg.png",
                "contour_alive": "vehicle/contour_alive/PASB707_3848ff44e4fbdb1650b7c55e8c82a2eb048cb48b15d9e94573de810b5430c6de.png",
                "medium": "vehicle/medium/PASB707_5bc1fc222f0c6545ee1d5e31a3a870614b3193d692ab48b7e8bd8227e3e78413.png",
                "default": "vehicle/small/PASB707_5adb831f57bb58011aec94abb7e54ede1cd75c46df3cd092550c165981c6a797.png",
                "local_small": "gui/ship_previews/PASB707.png",
                "contour_dead": "vehicle/contour_dead/PASB707_657b082e685da073bb0def2609f3fc37d2c4f345fca83cbdc7f3c25ed6ff2e2a.png",
                "large": "vehicle/large/PASB707_5d904e15710a21435baabc408792d7ac1e62b6eab2529d9f7902102bb8a7b133.png",
                "local_contour_dead": "gui/ship_dead_icons/PASB707.png",
                "local_contour_alive": "gui/ship_icons/PASB707.png",
                "small": "vehicle/small/PASB707_5adb831f57bb58011aec94abb7e54ede1cd75c46df3cd092550c165981c6a797.png",
                "contour": "vehicle/contour/PASB707_34d78818b71a080825c0bd016812f561b910cc283fe471c28bc2ec987e9d70d6.png"
            },
            "tags": [
                "Battleship",
                "special",
                "uiPremium",
                "canRent",
                "sellable",
                "glossUnapproved"
            ],
            "localization": {
                "shortmark": {
                    "ru": "California",
                    "fr": "California",
                    "en": "California",
                    "nl": "California",
                    "th": "California",
                    "pt_br": "California",
                    "zh_cn": "加利福尼亚",
                    "ko": "California",
                    "de": "California",
                    "tr": "California",
                    "it": "California",
                    "zh_sg": "加利福尼亚",
                    "uk": "California",
                    "es": "California",
                    "cs": "California",
                    "es_mx": "California",
                    "ja": "California",
                    "pl": "California",
                    "zh_tw": "California"
                },
                "description": {
                    "ru": "USS California, второй линкор типа Tennessee, был заложен в 1916 г. и вступил в строй в августе 1921 г. На протяжении всей своей мирной карьеры корабль был флагманом Тихоокеанского флота США. В 1941 г. получил повреждения от торпед и бомб и затонул. Годом позже корабль подняли и модернизировали, после чего он вернулся в строй и участвовал в боевых действиях в Тихом океане, включая кампанию на Марианских островах и Палау, а также Филиппинскую операцию и поддержку десанта на Окинаву.",
                    "fr": "L'USS California, le deuxième cuirassé de classe Tennessee, fut mis en construction en 1916 et entra en service en août 1921. Pendant sa carrière paisible, le navire fut le navire amiral de l'US Pacific Fleet. En 1941, il fut endommagé par des torpilles et des bombes et il coula. Un an plus tard, le navire fut renfloué et modernisé, puis il reprit son service et participa à des combats dans le Pacifique, notamment la campagne des îles Mariannes et Palaos, la campagne des Philippines et l'assaut contre Okinawa.",
                    "en": "USS California, the second Tennessee-class battleship, was laid down in 1916 and entered service in August 1921. Throughout her peacetime career, the ship was the flagship of the U.S. Pacific Fleet. In 1941 she was damaged by torpedoes and bombs and sank. A year later, the ship was raised and modernized, after which she returned to service and participated in combat in the Pacific Ocean, including the Mariana and Palau Islands campaign, the Philippines campaign, and the assault on Okinawa.",
                    "nl": "De kiel van de USS California, het tweede slagschip van de Tennessee-klasse, werd in 1916 gelegd, waarna het schip in augustus 1921 in dienst trad. Tijdens haar dienstjaren in vredestijd was de California het vlaggenschip van de U.S. Pacific Fleet. In 1941 werd ze beschadigd door bommen en torpedo's, en zonk ze. Een jaar later werd het schip naar de oppervlakte getakeld en gemoderniseerd, waarna ze weer in dienst trad en deelnam aan de strijd op de Stille Oceaan: de campagne bij de Mariana- en Palau-eilanden, de Filipijnse campagne, en de aanval op Okinawa.",
                    "th": "USS California ซึ่งเป็นเรือประจัญบานชั้น Tennessee ลำที่สองได้เริ่มทำการต่อในปี 1916 และเข้าประจำการในเดือนสิงหาคม 1921 ตลอดช่วงประจำการที่สงบของเรือ เรือลำนี้ได้ปฏิบัติหน้าที่เป็นเรือธงของกองเรือแปซิฟิคของสหรัฐฯ ในปี 1941 เรือเสียหายจากตอร์ปิโดและระเบิดทิ้งอากาศและจมในเวลาต่อมา หนึ่งปีต่อมา เรือได้ถูกกู้ขึ้นมาและปรับปรุงให้ทันสมัยและได้กลับเข้าประจำการและเข้าร่วมการรบในมหาสมุทรแปซิฟิครวมไปถึงสมรภูมิที่มาเรียนาและพาเลา, สมรภูมิฟิลิปปินส์และการโจมตีที่โอกินาว่า",
                    "pt_br": "USS California, o segundo encouraçado da classe Tennessee, começou a ser construído em 1916 e entrou em serviço em agosto de 1921. Ao longo de sua carreira pacífica, o navio foi o navio capitânia da Frota do Pacífico dos EUA. Em 1941 ele foi danificado por torpedos e bombas e afundou. Um ano depois, o navio foi erguido e modernizado. Depois disso, voltou ao serviço e participou de combates no Oceano Pacífico, incluindo a campanha das Ilhas Mariana e Palau, a campanha das Filipinas e o assalto a Okinawa.",
                    "zh_cn": "加利福尼亚是第二艘田纳西级战列舰，于1916年建造，1921年8月开始服役。在和平时期，该舰是M系大洋舰队的旗舰。1941年，它遭到鱼雷和炸弹攻击而沉没。一年后，该舰被打捞起，随后完成了现代化改造，然后重新开始服役并参加了大洋的战斗，包括海战和群岛战役，以及对登陆战的火力支持行动。",
                    "ko": "Tennessee급 전함 2번함 USS California는 1916년에 기공되어 1921년 8월에 취역했다. 전쟁이 발발하기 전까지 해당 전함은 미국 태평양 함대의 기함으로 운용되었다. 1941년, 해당 군함은 어뢰와 폭탄을 맞고 침몰했고, 1년 뒤에 인양되어 개조를 거쳐 복귀했다. 복귀 이후 태평양에서 마리아나제도 및 팔라우제도 전역, 필리핀 전역, 오키나와 공습 등의 전투에 참여했다.",
                    "de": "Die USS California, das zweite Schlachtschiff der Tennessee-Klasse, wurde 1916 auf Kiel gelegt und im August 1921 in Dienst gestellt. Für den friedlichen Teil ihrer Dienstzeit war sie das Flaggschiff der US-Pazifikflotte. Im Jahr 1941 wurde sie durch Torpedos und Bomben beschädigt und sank. Ein Jahr später wurde das Schiff gehoben und modernisiert, bevor es in den Dienst zurückkehrte. Anschließend wurde es im Pazifikkrieg eingesetzt, wie etwa bei den Angriffen auf die Marianen- und Palauinseln, auf die Philippinen und auf Okinawa.",
                    "tr": "İkinci Tennessee sınıfı zırhlı olan USS California, 1916'da kızağa kondu ve Ağustos 1921'de hizmete alındı. Gemi, barış içinde geçen kariyeri boyunca ABD Pasifik Filosunun sancak gemisiydi. 1941'de torpidolar ve bombalardan aldığı hasar sonucunda battı. Gemi bir yıl sonra yüzdürüldü ve modernize edildi. Ardından hizmete geri döndü, Mariana ve Palau Adaları harekâtları, Filipinler harekâtı ve Okinawa taarruzu gibi Pasifik Okyanusu çatışmalarına katıldı.",
                    "it": "La USS California, seconda corazzata di classe Tennessee, fu impostata nel 1916 ed entrò in servizio nell'agosto del 1921. Durante la sua pacifica carriera, questa nave fu l'ammiraglia della Flotta del Pacifico degli Stati Uniti. Nel 1941 fu danneggiata da siluri e bombe, e infine affondò. Un anno dopo, la nave fu rimessa a galla e modernizzata, dopodiché tornò in servizio e prese parte a combattimenti nell'Oceano Pacifico, tra cui la campagna delle Marianne e delle isole Palau, la campagna delle Filippine e l'assalto a Okinawa.",
                    "zh_sg": "USS加利福尼亚号是田纳西级第二艘战列舰，于1916年铺设龙骨，并于1921年8月服役。在它平静的职业生涯中，这艘战舰是美国太平洋舰队的旗舰。1941年，它被鱼雷和炸弹损坏并沉没。一年后，这艘战舰被捞起，并进行了现代化改造，之后它重新服役，参加了太平洋的战斗，包括马里亚纳群岛及帕劳战役、菲律宾战役和冲绳岛战役。",
                    "uk": "USS California, другий лінкор типу Tennessee, був закладений у 1916 р. і став до ладу в серпні 1921 р. Протягом своєї мирної кар'єри корабель був флагманом Тихоокеанського флоту США. У 1941 р. отримав пошкодження від торпед та бомб і затонув. Роком пізніше корабель підняли та модернізували, після чого він повернувся в стрій і брав участь у бойових діях у Тихому океані, зокрема в кампанії на Маріанських островах та Палау, а також Філіппінській операції та підтримці десанту на Окінаву.",
                    "es": "El USS California, el segundo acorazado de clase Tennessee, se puso en grada en 1916 y entró en servicio en agosto de 1921. Durante su carrera pacífica, este barco fue el buque insignia de la Flota del Pacífico estadounidense. En 1941, recibió el daño de torpedos y bombas y se hundió. Un año después, el barco se rescató y se modernizó, tras lo cual volvió al servicio y participó en combates en el océano Pacífico, incluyendo la campaña de las islas Marianas y Palau, la campaña de Filipinas y el asalto a Okinawa.",
                    "cs": "USS California, druhá bitevní loď třídy Tennessee, se začala stavět v roce 1916 a do služby byla zařazena v srpnu 1921. V době míru byla vlajkovou lodí amerického Tichomořského loďstva. Roku 1941 byla poškozena torpédy a pumami a potopila se. O rok později byla vyzdvižena a zmodernizována, načež se vrátila do služby a zapojila se do bojů v Tichém oceánu, včetně tažení na Mariany a Palau, tažení na Filipíny a útoku na Okinawu.",
                    "es_mx": "El USS California, el segundo acorazado de clase Tennessee, fue puesto en grada en 1916 y entró en servicio en agosto de 1921. A lo largo de su carrera pacífica, el barco fue el buque insignia de la Flota del Pacífico de EE. UU. En 1941, fue dañado por torpedos y bombas, y se hundido. Un año después, el barco fue levantado y modernizado, después de lo cual volvió al servicio y participó en combates en el océano Pacífico, incluida la campaña de las islas Marianas y Palaos, la campaña de Filipinas y el asalto a Okinawa.",
                    "ja": "テネシー級戦艦 2 番艦カリフォルニアは 1916 年に起工され、1921 年 8 月に就役しました。その平和的な艦歴を通じて、本艦はアメリカ太平洋艦隊の旗艦を務めました。1941 年、本艦は魚雷や爆弾により損害を受け、沈没しました。1 年後、カリフォルニアは浮揚・近代化されて復帰し、マリアナ・パラオ諸島の戦い、フィリピンの戦い、沖縄の強襲作戦など、太平洋における戦闘に参加しました。",
                    "pl": "Budowę USS California, drugiego pancernika typu Tennessee rozpoczęto w 1916 roku, a do służby wszedł on w sierpniu 1921. W trakcie swojej kariery w czasie pokoju był okrętem flagowym amerykańskiej Floty Pacyficznej. W 1941 roku został uszkodzony przez torpedy i bomby, po czym zatonął. Rok później okręt został podniesiony z dna i zmodernizowany, by następnie powrócić do służby i wziąć udział w walkach na Oceanie Spokojnym, m.in. kampaniach na Marianach, Palau i Filipinach, a także natarciu na Okinawę.",
                    "zh_tw": "USS California 為第二艘 Tennessee 級主力艦，於 1916 年安放龍骨並於 1921 年 8 月投入服役。在她的和平生涯裡，此艦艇一直都是美國太平洋艦隊的旗艦。1941年，她被魚雷和炸彈損壞並沉沒。一年後，此艦艇被打撈起來並進行了現代化改造，之後重新服役並參加了太平洋作戰，包括馬里亞納群島及帛琉戰役、菲律賓戰役，以及沖繩島突擊。"
                },
                "mark": {
                    "ru": "California",
                    "fr": "California",
                    "en": "California",
                    "nl": "California",
                    "th": "California",
                    "pt_br": "California",
                    "zh_cn": "加利福尼亚",
                    "ko": "California",
                    "de": "California",
                    "tr": "California",
                    "it": "California",
                    "zh_sg": "加利福尼亚",
                    "uk": "California",
                    "es": "California",
                    "cs": "California",
                    "es_mx": "California",
                    "ja": "California",
                    "pl": "California",
                    "zh_tw": "California"
                }
            },
            "nation": "usa"
        },
        {
            "level": 9,
            "name": "PASC209_Seattle",
            "icons": {
                "local_contour": "gui/ship_bars/PASC209_h_bg.png",
                "contour_alive": "vehicle/contour_alive/PASC209_d29520ec4106a04f034d64740bc3dcc69c2ffd19005d58de2107d72180fc81bd.png",
                "medium": "vehicle/medium/PASC209_c1d384f8e52d0ebf1eccf02f297657fe297ccc2148c2f7b7ee1106011f856186.png",
                "default": "vehicle/small/PASC209_e66952791db4785c96f66f8af4ae476f47fb115976c5a7ccaeba97a8deda3a26.png",
                "local_small": "gui/ship_previews/PASC209.png",
                "contour_dead": "vehicle/contour_dead/PASC209_dd338a103efcddf61ccd85f0593601bc9686daf4554e0e8705bbd46848c0b290.png",
                "large": "vehicle/large/PASC209_10700b0259bf6188e597ed520884c0e1f07613e3dfa76ef1b6b37252d6065849.png",
                "local_contour_dead": "gui/ship_dead_icons/PASC209.png",
                "local_contour_alive": "gui/ship_icons/PASC209.png",
                "small": "vehicle/small/PASC209_e66952791db4785c96f66f8af4ae476f47fb115976c5a7ccaeba97a8deda3a26.png",
                "contour": "vehicle/contour/PASC209_dd17676c1e1990e8fd96e7503e0376d90af2cbbcc03a8c73837384646afa1911.png"
            },
            "tags": [
                "Cruiser",
                "upgradeable",
                "sellable",
                "buyable"
            ],
            "localization": {
                "shortmark": {
                    "ru": "Seattle",
                    "fr": "Seattle",
                    "en": "Seattle",
                    "nl": "Seattle",
                    "th": "Seattle",
                    "pt_br": "Seattle",
                    "zh_cn": "西雅图",
                    "ko": "Seattle",
                    "de": "Seattle",
                    "tr": "Seattle",
                    "it": "Seattle",
                    "zh_sg": "西雅图",
                    "uk": "Seattle",
                    "es": "Seattle",
                    "cs": "Seattle",
                    "es_mx": "Seattle",
                    "ja": "Seattle",
                    "pl": "Seattle",
                    "zh_tw": "Seattle"
                },
                "description": {
                    "ru": "В начале 1940-х гг. в США прорабатывались новые крейсеры, призванные выполнять задачи ПВО. Они должны были иметь 12 универсальных 152-мм орудий, скорость 33 уз. и большую толщину броневой палубы для защиты от авиабомб. После начала Второй мировой войны инженеры больше не были скованы договорными ограничениями, однако при этом корабль не должен был выходить за рамки размеров лёгкого крейсера. Проект не был воплощён и послужил основой для разработок, лёгших в основу крейсеров типа Worcester.",
                    "fr": "Au début des années 1940, les États-Unis développaient activement de nouveaux croiseurs conçus spécialement pour remplir des missions de défense aérienne. Ils devaient disposer de 12 canons à usage mixte de 152 mm, d'une vitesse de 33 nœuds et d'un pont blindé épais pour les protéger contre les bombes aériennes. Quand la Seconde Guerre mondiale éclata, les ingénieurs n'étaient plus limités par les restrictions des traités, mais la taille du navire devait rester équivalente à celle d'un croiseur léger. Le projet ne vit jamais le jour, mais les concepts sous-jacents servirent de base pour la conception des croiseurs de classe Worcester.",
                    "en": "During the early 1940s, the United States was actively involved in the development of new cruisers specifically designed to fulfill air-defense missions. They were to have 12 dual-purpose 152 mm guns, a speed of 33 knots, and a thick armor deck to protect against aerial bombs. After the outbreak of World War II, engineers were no longer bound by treaty constraints, although the ship's size was to remain within the limits of a light cruiser. The project never came to life, but its underlying concepts served as the basis for the subsequent design of the Worcester-class cruisers.",
                    "nl": "Begin jaren 40 was de V.S. actief betrokken bij de ontwikkeling van nieuwe kruisers die speciaal voor luchtverdedigingsmissies werden ontworpen. Ze moesten twaalf 152 mm dubbeldoelkanonnen en een snelheid van 33 knopen hebben, plus een pantserdek dat dik genoeg was om bescherming tegen vliegtuigbommen te bieden. Na het uitbreken van de Tweede Wereldoorlog, hoefden ingenieurs zich niet langer aan verdragsbeperkingen te houden, maar de omvang van het schip moest wel binnen de limieten van een lichte kruiser blijven. Het project werd nooit gerealiseerd, maar zijn onderliggende concepten dienden wel als basis voor het ontwerp van de Worcester-klasse kruisers.",
                    "th": "ในช่วงต้นทศวรรษ 1940 ทางสหรัฐฯนั้นพยายามอย่างมากในการพัฒนาเรือลาดตระเวนใหม่ที่ออกแบบมาเฉพาะสำหรับการปฏิบัติการป้องกันภัยจากอากาศยาน ตัวเรือนั้นควรจะติดตั้งปืนสองวัตถุประสงค์ 152 มม. 12 กระบอก, ทำความเร็วได้ 33 ไมล์ทะเลและดาดฟ้าหุ้มเกราะที่หนาและป้องกันระเบิดทิ้งอากาศได้ หลังจากที่สงครามโลกครั้งที่สองเริ่มขึ้น เหล่าวิศวกรก็ไม่ได้ถูกจำกัดโดยข้อตกลงของสนธิสัญญาอีกต่อไปแม้ว่าขนาดของเรือนั้นจะยังคงอยู่ในขอบข่ายของเรือลาดตระเวนเบา โครงการนี้ไม่ได้รับการอนุมัติแต่แนวคิดที่ใช้อยู่ก็กลายเป็นพื้นฐานให้กับการออกแบบครั้งถัดมาของเรือลาดตระเวนชั้น \"Worcester",
                    "pt_br": "Durante o início da década de 1940, os Estados Unidos estiveram ativamente envolvidos no desenvolvimento de novos cruzadores especificamente projetados para cumprir missões de defesa aérea. Eles deveriam ter 12 canhões de 152 mm de dupla finalidade, uma velocidade de 33 nós e uma blindagem grossa para proteção contra bombas aéreas. Após a eclosão da Segunda Guerra Mundial, os engenheiros não estavam mais vinculados às restrições do tratado, embora o tamanho do navio permanecesse dentro dos limites de um cruzador leve. O projeto nunca ganhou vida, mas seus conceitos subjacentes serviram de base para o design subsequente dos cruzadores da classe Worcester.",
                    "zh_cn": "20世纪40年代初，M系积极参与了用于防空的新型巡洋舰的研发。它们设计装备12门152毫米两用炮，具备33节航速，以及较厚的装甲甲板以抵御空中炸弹。 大战爆发后，虽然工程师们不再受条约约束，但是该舰的尺寸依然要保持在轻巡洋舰的范围内。该项目从未实现，但其基本概念成为了后来伍斯特级巡洋舰的设计基础。",
                    "ko": "1940년 초, 미국에서는 대공 임무에 특화된 신규 순양함의 설계 작업이 활발히 이루어지고 있었다. 해당 군함은 152mm 양용포 12문과 33노트의 속력을 갖추는 동시에 두꺼운 장갑 갑판을 설치하여 공중 폭격에 대한 방호력을 갖추었다. 제2차 세계대전이 발발하자 기술자들은 더 이상 조약을 통해 강제되던 제한에 연연하지 않아도 되었지만, 해당 군함의 선체 크기는 경순양함의 한도에 맞추기로 하였다. 해당 기획은 실현되지 않았지만, 그 기반 개념은 후속 군함인 Worcester급 순양함 설계의 토대가 되었다.",
                    "de": "In den frühen 1940er Jahren engagierten sich die Vereinigten Staaten aktiv an der Entwicklung neuer Kreuzer, die speziell für Flugabwehraufgaben eingesetzt werden sollten. Vorgesehen waren zwölf 152-mm-Mehrzweckgeschütze, eine Geschwindigkeit von 33 Knoten und ein dickes Panzerdeck zum Schutz vor Fliegerbomben. Nach dem Ausbruch des Zweiten Weltkriegs waren die Ingenieure nicht mehr an die Einschränkungen durch Abkommen gebunden – dennoch sollte die Größe des Schiffs innerhalb der Grenzen eines leichten Kreuzers bleiben. Das Projekt wurde nie umgesetzt, aber seine zugrunde liegenden Konzepte dienten als Grundlage für den nachfolgenden Entwurf der Kreuzer der Worcester-Klasse.",
                    "tr": "Amerika Birleşik Devletleri, 1940'ların başlarında hava savunma görevleri için özel olarak tasarlanmış yeni kruvazörler geliştirmek için yoğun bir çalışma içindeydi. 12 adet 152 mm'lik çift amaçlı topa, 33 knot hıza ve hava bombalarına karşı korunmak için kalın bir zırhlı güverteye sahip olacaklardı. II. Dünya Savaşı çıktıktan sonra mühendislerin önünde herhangi bir anlaşma sınırlaması kalmamıştı ancak geminin boyutları bir hafif kruvazörün sınırları içinde kalacaktı. Proje hayata hiç geçirilmedi ancak temelindeki konseptler daha sonra Worcester sınıfı kruvazörlerin tasarımının temelini oluşturdu.",
                    "it": "Durante i primi anni '40, gli Stati Uniti furono attivamente coinvolti nello sviluppo di nuovi incrociatori progettati specificatamente per svolgere missioni di difesa aerea. Avrebbero dovuto avere 12 cannoni da 152 mm a duplice impiego, una velocità di 33 nodi e uno spesso ponte corazzato per difendersi dalle bombe aeree. Con lo scoppio della Seconda Guerra Mondiale, gli ingegneri non furono più vincolati dai trattati, sebbene le dimensioni della nave dovessero rimanere all'interno dei limiti di un incrociatore leggero. Il progetto non prese mai vita, ma i suoi concetti alla base posarono la prima pietra del progetto dei successivi incrociatori di classe Worcester.",
                    "zh_sg": "在20世纪40年代初，美国积极参与开发专门用于执行防空任务的新型巡洋舰。它们将具有12门152毫米两用炮、33节的航速，以及抵御空投炸弹的厚装甲甲板。二战爆发后，工程师不再受到条约限制，不过该战舰的尺寸依然保持在轻型巡洋舰的范围内。该项目从未实现，但其基本概念成为伍斯特级巡洋舰后续设计的基础。",
                    "uk": "На початку 1940-х років у США опрацьовували нові крейсери, покликані виконувати завдання ППО. Планувалося, що вони матимуть 12 універсальних 152-мм гармат, швидкість 33 вуз та велику товщину броньової палуби для захисту від авіабомб. Після початку Другої світової війни інженери більше не були скуті договірними обмеженнями, проте корабель не повинен був виходити за межі розмірів легкого крейсера. Проєкт не був втілений і став підґрунтям для розробок, що лягли в основу крейсерів типу Worcester.",
                    "es": "A principios de la década de 1940, Estados Unidos se involucró de forma activa en el desarrollo de nuevos cruceros diseñados específicamente para cumplir misiones de defensa antiaérea. Iban a tener 12 cañones de 152 mm de doble propósito, una velocidad de 33 nudos y una cubierta blindada resistente como protección frente a bombas aéreas. Tras el estallido de la Segunda Guerra Mundial, los ingenieros ya no estaban limitados por las restricciones de tratados, aunque el tamaño del barco iba a mantenerse dentro de los límites para un crucero ligero. El proyecto nunca cobró vida, pero sus conceptos subyacentes sirvieron como base para el diseño posterior de la clase de cruceros Worcester.",
                    "cs": "Počátkem 40. let dvacátého století se Spojené státy aktivně angažovaly ve vývoji nových křižníků navržených speciálně pro plnění úkolů protivzdušné obrany. Měly mít 12 dvouúčelových děl ráže 152 mm, rychlost 33 uzlů a silný pancíř paluby na ochranu proti leteckým pumám. Po vypuknutí druhé světové války již neměli inženýři nadále svázané ruce smluvními závazky, nicméně velikost lodi měla zůstat v rozmezí lehkého křižníku. K realizaci nového projektu sice nikdy nedošlo, ale jeho hlavní koncepty posloužily jako základ pro následný návrh křižníků třídy Worcester.",
                    "es_mx": "A principios de la década de 1940, Estados Unidos participó activamente en el desarrollo de nuevos cruceros diseñados específicamente para cumplir misiones de defensa aérea. Debían tener 12 cañones de 152 mm de doble propósito, una velocidad de 33 nudos y una cubierta de armadura gruesa como protección contra las bombas aéreas. Después del estallido de la Segunda Guerra Mundial, los ingenieros ya no estaban sujetos a las restricciones de los tratados, aunque el tamaño del barco se mantendría dentro de los límites de un crucero ligero. El proyecto nunca cobró vida, pero sus conceptos subyacentes sirvieron como base para el diseño posterior de los cruceros de la clase Worcester.",
                    "ja": "1940 年代初頭、アメリカは防空任務を遂行するために特別に設計された新たな巡洋艦の開発を積極的に進めていました。本案は 152 mm 両用砲を 12 門搭載し、速力は 33 ノットで、航空爆弾に対して防御するための厚い装甲甲板を備えることになっていました。これを具現化したのがこのシアトルです。第二次世界大戦の勃発後、本案の大きさは軽巡洋艦の制限内に留まることになったものの、技術者はもはや海軍軍縮条約の制約に拘束されなくなりました。本案は実際には建造に至りませんでしたが、その基礎となるコンセプトは、その後のウースター級軽巡洋艦の設計のベースとなりました。",
                    "pl": "Na początku lat 40. XX wieku Stany Zjednoczone aktywnie rozwijały nowe krążowniki, zaprojektowane z myślą o realizacji misji przeciwlotniczych. Miały być wyposażone w 12 uniwersalnych dział kal. 152 mm, rozwijać prędkość 33 węzłów i posiadać gruby pancerz pokładowy, chroniący przed bombami lotniczymi. Po wybuchu II wojny światowej inżynierowie nie byli już ograniczeni postanowieniami traktatów, choć rozmiar okrętu miał pozostać w ramach limitów krążownika lekkiego. Projekt nigdy nie wszedł w życie, jednak zawarte w nim pomysły zostały potem wykorzystane w kolejnych projektach krążowników typu Worcester.",
                    "zh_tw": "1940 年代早期，美國積極參與進行防空任務專用的新型巡洋艦之開發。她們將擁有十二門 152 毫米高平兩用火炮，33 節的航速，以及擁有厚裝甲甲板以抵禦航空炸彈。第二次世界大戰爆發後，工程師不再受到條約的限制，然而艦艇尺寸仍維持在輕型巡洋艦的範圍內。此計畫從未實現，但其基本概念成為了後續 Worcester 級巡洋艦的設計基礎。"
                },
                "mark": {
                    "ru": "Seattle",
                    "fr": "Seattle",
                    "en": "Seattle",
                    "nl": "Seattle",
                    "th": "Seattle",
                    "pt_br": "Seattle",
                    "zh_cn": "西雅图",
                    "ko": "Seattle",
                    "de": "Seattle",
                    "tr": "Seattle",
                    "it": "Seattle",
                    "zh_sg": "西雅图",
                    "uk": "Seattle",
                    "es": "Seattle",
                    "cs": "Seattle",
                    "es_mx": "Seattle",
                    "ja": "Seattle",
                    "pl": "Seattle",
                    "zh_tw": "Seattle"
                }
            },
            "nation": "usa"
        },
        {
            "level": 10,
            "name": "PJSB510_Shikishima",
            "icons": {
                "local_contour": "gui/ship_bars/PJSB510_h_bg.png",
                "contour_alive": "vehicle/contour_alive/PJSB510_a42820559639cfd5e81e61102b7dbdab70b9e3a71ec244355662f7ef8ad3bb7d.png",
                "medium": "vehicle/medium/PJSB510_92c1541caa0251241df1625b51a836f39a562361c12587e4823761b2414391bc.png",
                "default": "vehicle/small/PJSB510_b46a68a145c607e6f49c4cd5f70a42903cc4f094b63ee00a78f9429c0e36eb15.png",
                "local_small": "gui/ship_previews/PJSB510.png",
                "contour_dead": "vehicle/contour_dead/PJSB510_4ecc7973595c08005240e535d77de984b44a7e5e52a89b1da8ec6930ac2edde1.png",
                "large": "vehicle/large/PJSB510_d0fb9bb4369a0d629ed6866f42ef67d5b565ed541bd5381f7c635210d2b60325.png",
                "local_contour_dead": "gui/ship_dead_icons/PJSB510.png",
                "local_contour_alive": "gui/ship_icons/PJSB510.png",
                "small": "vehicle/small/PJSB510_b46a68a145c607e6f49c4cd5f70a42903cc4f094b63ee00a78f9429c0e36eb15.png",
                "contour": "vehicle/contour/PJSB510_5d73d6485fe6ce461e18436dd8cb95b95330e61ae89def3f6045aa82f0a6fedd.png"
            },
            "tags": [
                "Battleship",
                "ultimate",
                "uiSpecial",
                "canRent",
                "glossUnapproved"
            ],
            "localization": {
                "shortmark": {
                    "ru": "Shikishima",
                    "fr": "Shikishima",
                    "en": "Shikishima",
                    "nl": "Shikishima",
                    "th": "Shikishima",
                    "pt_br": "Shikishima",
                    "zh_cn": "鲙",
                    "ko": "Shikishima",
                    "de": "Shikishima",
                    "tr": "Shikishima",
                    "it": "Shikishima",
                    "zh_sg": "敷岛",
                    "uk": "Shikishima",
                    "es": "Shikishima",
                    "cs": "Shikishima",
                    "es_mx": "Shikishima",
                    "ja": "敷島",
                    "pl": "Shikishima",
                    "zh_tw": "Shikishima"
                },
                "description": {
                    "ru": "Планы строительства линкоров типа Yamato предполагали постройку восьми кораблей до 1950 г. В начале 1941 г. программа была скорректирована: опираясь на данные разведки о масштабах строительства крупных кораблей в США, руководство японского флота решило увеличить количество строящихся линкоров. Один из кораблей предполагалось построить по типу Yamato, а все последующие — по улучшенному проекту, с 510-мм артиллерией главного калибра. Шестиорудийный вариант, с тремя башнями главного калибра, имел стандартное водоизмещение 65 700 т.",
                    "fr": "Les plans pour les cuirassés de classe Yamato prévoyaient la construction de huit navires avant 1950. Début 1941, le programme fut ajusté : en se basant sur des renseignements liés à l'échelle de construction de navires imposants aux États-Unis, les dirigeants de la marine japonaise décidèrent d'augmenter le nombre de cuirassés en cours de construction. L'un des navires était censé être construit en suivant le design de la classe Yamato, et tous les suivants avec un design amélioré comportant une batterie principale de 510 mm. Une variante à six canons avec trois tourelles de batterie principale disposait d'un déplacement standard de 65 700 tonnes.",
                    "en": "The plans for the Yamato-class battleships included the construction of eight ships before 1950. At the beginning of 1941, the program was adjusted: Based on intelligence data on the scale of construction of capital ships in the U.S., the leadership of the Japanese Navy decided to increase the number of battleships under construction. One of the ships was supposed to be built according to the design of the Yamato class, and all subsequent ones—according to an improved design with 510 mm main battery artillery. A six-gun variant with three main battery turrets had a standard displacement of 65,700 tons.",
                    "nl": "De plannen voor de Yamato-klasse slagschepen bestonden uit de constructie van acht schepen voor 1950. Begin 1941 werd het programma aangepast: naar aanleiding van inlichtingen over de constructie van grote schepen in de VS, besloot de admiraliteit van de Japanse Keizerlijke Marine om meer slagschepen te bouwen. Een van die schepen zou volgens het ontwerp van de Yamato-klasse worden gebouwd, en de rest volgens een verbeterd ontwerp met 510 mm hoofdgeschut. Een variant met drie tweelingtorens had een standaard waterverplaatsing van 65.700 ton.",
                    "th": "แผนของเรือประจัญบานชั้น Yamato นั้นมีการกำหนดต่อเรือแปดลำให้แล้วเสร็จก่อนปี 1950 ในช่วงต้นปี 1941 ก็มีการปรับโครงการโดยใช้ข่าวกรองการต่อเรือขนาดใหญ่ของสหรัฐฯ ทางฝ่ายเสนาธิการกองทัพเรือญี่ปุ่นก็ได้มีคำสั่งให้ต่อเรือประจัญบานเพิ่มเติมจากที่วางแผนเอาไว้ในช่วงแรก หนึ่งในเรือที่จะต่อนั้นมีมาจากการออกแบบของเรือชั้น Yamato ที่เสนอให้ติดตั้งปืนหลักขนาด 510 มม.รุ่นปรับปรุงใหม่เอาไว้บนเรือ รุ่นออกแบบที่ใช้ปืนหกกระบอกติดตั้งบนป้อมปืนหลักสามป้อมนั้นมีระวางขับมาตรฐานอยู่ที่ 65,700 ตัน",
                    "pt_br": "Os planos para os encouraçados da classe Yamato incluíam a construção de oito navios antes de 1950. No início de 1941, o programa foi ajustado: com base em dados de inteligência sobre a escala de construção de grandes navios nos EUA, a liderança da Marinha japonesa decidiu aumentar o número de encouraçados em construção. Um dos navios deveria ser construído de acordo com o projeto da classe Yamato, e todos os subsequentes de acordo com um projeto aprimorado com artilharia de bateria principal de 510 mm. Uma variante de seis canhões com três torretas de bateria principal tinha um deslocamento padrão de 65.700 toneladas.",
                    "zh_cn": "鲸级战列舰的计划包括在1950年前建造8艘战舰。1941年初，该计划进行了调整：根据有关M系大型舰艇建造规模的情报资料，R系海军领导层决定增加在建战列舰的数量。其中一艘战列舰应该按照鲸级的设计建造，随后的所有战列舰则按照改进后的设计建造，配备510毫米主炮。配备三座主炮炮塔，六门火炮的型号的标准排水量为65700吨。",
                    "ko": "Yamato급 전함 계획에는 1950년 이전의 군함 8척 건조가 포함되어 있었다. 1941년 초반, 미국의 대형 군함 건조 정보를 입수한 일본 수뇌부는 건조할 전함 수를 늘렸다. 그중 하나는 Yamato급 군함 설계에 따라 건조될 예정이었으며 그 외 모든 전함은 510mm 주함포가 포함된 개량형 설계안을 토대로 제작될 계획이었다. 개량형 설계안 중에서는 함포 6문을 포탑 3개에 장착하고 표준 배수량 65,700톤의 제원을 갖추었던 변형안도 존재하였다.",
                    "de": "Die Pläne für die Schlachtschiffe der Yamato-Klasse sahen den Bau von acht Schiffen bis zum Jahr 1950 vor. Anfang 1941 wurde das Programm angepasst: Auf Grundlage von Geheimdienstberichten über den Bau von Großkampfschiffen in den USA gab der Führungsstab der Kaiserlich Japanischen Marine den Bau weiterer Schlachtschiffe in Auftrag. Eines der Schiffe sollte nach dem Entwurf der Yamato-Klasse gebaut werden – alle nachfolgenden nach einem verbesserten Entwurf mit 510-mm-Hauptbatteriegeschützen. Eine Variante mit sechs Geschützen in drei Hauptbatterietürmen hatte eine Standardverdrängung von 65 700 Tonnen.",
                    "tr": "Yamato sınıfı zırhlı planlarında 1950'den önce sekiz adet gemi inşa edilmesi bulunuyordu. 1941 başladında program değiştirildi: ABD'de büyük gemilerin inşa edildiğine dair istihbarat alan Japon Donanması yönetimi, inşa edilmekte olan zırhlı sayısını artırmaya karar verdi. Gemilerden biri Yamato sınıfı tasarımına göre, ardından gelenler ise 510 mm'lik ana batarya topları olan iyileştirilmiş bir tasarıma göre inşa edilecekti. Üç ana batarya taretinde altı adet topu olan bir varyant, 65.700 ton deplasmana sahipti.",
                    "it": "I piani per le corazzate di classe Yamato prevedevano la costruzione di otto navi prima del 1950. All'inizio del 1941, il programma fu modificato: sulla base dei dati dell'intelligence sulla costruzione di grandi navi negli Stati Uniti, il Comando della Marina giapponese decise di aumentare il numero di corazzate in costruzione. Una delle navi avrebbe dovuto essere costruita secondo il progetto della classe Yamato, mentre tutte le successive si sarebbero dovute basare su un progetto migliorato con artiglieria principale da 510 mm. Una delle varianti, con dislocamento standard pari a 65.700 tonnellate, avrebbe dovuto essere armata con sei cannoni in tre torrette della batteria principale.",
                    "zh_sg": "大和级战列舰计划包括在1950年之前建造八艘战舰。1941年初，该计划进行了调整：根据美国建造主力舰规模的情报数据，日本海军领导层决定增加正在建造的战列舰数量。其中一艘战舰本应根据大和级的设计而建造，所有后续战舰根据改进的设计而建造，配备510毫米主炮。配备6门火炮和3座主炮塔的衍生型号具有标准排水量65,700吨。",
                    "uk": "Плани будівництва лінкорів типу Yamato передбачали будівництво восьми кораблів до 1950 року. На початку 1941 р. програма була скоригована: спираючись на дані розвідки про масштаби будівництва великих кораблів у США, керівництво японського флоту вирішило збільшити кількість лінкорів, запланованих до побудови. Один із кораблів передбачали побудувати за типом Yamato, а всі наступні — за поліпшеним проєктом, з 510-мм артилерією головного калібру. Шестигарматний варіант, з трьома баштами головного калібру, мав стандартну водотоннажність 65 700 т.",
                    "es": "Los planes para los acorazados de clase Yamato incluían la construcción de ocho barcos antes de 1950. A principios de 1941, el programa se ajustó: al recibir información de los servicios secretos sobre la escala de la construcción de grandes barcos en EE. UU., los mandos de la Armada japonesa decidieron aumentar el número de acorazados en construcción. Uno de los barcos iba a construirse según el diseño de la clase Yamato; y todos los posteriores, según un diseño mejorado con artillería de la batería principal de 510 mm. Una variante de seis cañones con tres torretas de la batería principal tenía un desplazamiento estándar de 65 700 toneladas.",
                    "cs": "Plány pro bitevní lodě třídy Yamato počítaly s výstavbou osmi takových lodí před rokem 1950. Počátkem roku 1941 byl program upraven: Na základě zpravodajských údajů o rozsahu výstavby velkých lodí ve Spojených státech rozhodlo vedení japonského námořnictva o navýšení počtu stavěných bitevních lodí. Jedna z nich měla být postavena podle návrhu třídy Yamato, zatímco všechny následující podle zdokonaleného návrhu s 510mm dělostřelectvem hlavní baterie. Varianta se šesti děly ve třech věžích hlavní baterie disponovala standardním výtlakem 65 700 tun.",
                    "es_mx": "Los planes para los acorazados de clase Yamato incluían la construcción de ocho barcos antes de 1950. A principios de 1941, el programa fue ajustado: basándose en datos de inteligencia sobre la escala de construcción de buques capitales en los EE. UU., el liderazgo de la Armada de Japón decidió aumentar la cantidad de acorazados en construcción. Uno de los barcos debía construirse según el diseño de la clase Yamato, y todos los siguientes, según un diseño mejorado con artillería de la batería principal de 510 mm. Una variante de seis cañones con tres torretas de la batería principal tenía un desplazamiento estándar de 65 700 toneladas.",
                    "ja": "大和型戦艦の計画では、1950 年までに同級艦 8 隻を建造する予定でした。しかし 1941年 初頭にこの計画は修正されました。アメリカにおける大型艦の建造に関する情報に基づいて、大日本帝国海軍指導部は戦艦の建造数を増加させることを決定しました。このうち 1 隻は大和型戦艦の設計案によって建造される予定でしたが、続く全ての艦艇は、510 mm 主砲を搭載する改良型の設計案に従って建造されることになりました。主砲塔 3 基 6 門を備えた設計案の基準排水量は 65,700 トンでした。この構想を具現化した艦艇が敷島です。",
                    "pl": "Plan zakładał budowę ośmiu pancerników typu Yamato przed rokiem 1950. Na początku 1941 roku program został skorygowany: na podstawie danych wywiadowczych dotyczących skali budowy dużych okrętów w Stanach Zjednoczonych dowództwo japońskiej marynarki zdecydowało się zwiększyć liczbę budowanych pancerników. Jeden z okrętów miał powstać według projektu typu Yamato, a wszystkie kolejne – według ulepszonego projektu z artylerią główną kal. 510 mm. Wariant z sześcioma działami głównymi w trzech wieżach miał standardową wyporność 65 700 ton.",
                    "zh_tw": "Yamato 級主力艦的計畫內容包括在 1950 年之前建造 8 艘艦艇。1941 年初，計畫有所調整：日本海軍領導收到有關美國建造大型艦艇的規模情報，決定建造更多主力艦。其中一艘艦艇本應按照 Yamato 級的設計建造，而所有後續艦艇則根據一項裝備 510 毫米主炮的改進設計來建造。該計畫擁有三座主炮塔、六門火炮，以及 65,700 噸的標準排水量。"
                },
                "mark": {
                    "ru": "Shikishima",
                    "fr": "Shikishima",
                    "en": "Shikishima",
                    "nl": "Shikishima",
                    "th": "Shikishima",
                    "pt_br": "Shikishima",
                    "zh_cn": "鲙",
                    "ko": "Shikishima",
                    "de": "Shikishima",
                    "tr": "Shikishima",
                    "it": "Shikishima",
                    "zh_sg": "敷岛",
                    "uk": "Shikishima",
                    "es": "Shikishima",
                    "cs": "Shikishima",
                    "es_mx": "Shikishima",
                    "ja": "敷島",
                    "pl": "Shikishima",
                    "zh_tw": "Shikishima"
                }
            },
            "nation": "japan"
        },
       
      ];
    
      describe('initial state', () => {
          it('creates the store with initial state', () => {
            setActivePinia(createPinia());
        
            const store = useShipsStore();
        
            expect(store.ships).toEqual([]);
            expect(store.nations).toEqual([]);
            expect(store.shipTypes).toEqual([]);
            expect(store.mediaPath).toBe('');
        
            expect(store.selectedLanguage).toBe('en');
            expect(store.selectedSort).toBe('asc');
        
            expect(store.selectedNation).toEqual([]);
            expect(store.selectedType).toEqual([]);
            expect(store.selectedLevel).toEqual([]);
            expect(store.shipSearch).toBe('');
        
            expect(store.loading).toBe(false);
            expect(store.error).toBeNull();
          });
    });
    
    describe('resetAllFilters', () => {
        it('resets all filters', () => {
          setActivePinia(createPinia());
    
          const store = useShipsStore();
    
          store.selectedNation = ['Japan'];
          store.selectedType = ['Destroyer'];
          store.selectedLevel = [10];
          store.shipSearch = 'Yamato';
    
          store.resetAllFilters();
    
          expect(store.selectedNation).toEqual([]);
          expect(store.selectedType).toEqual([]);
          expect(store.selectedLevel).toEqual([]);
          expect(store.shipSearch).toBe('');
        });
    });

    describe('toggleNations', () => {
        it('adds a nation', () => {
            setActivePinia(createPinia());

            const store = useShipsStore();

            store.toggleNations('ussr');

            expect(store.selectedNation).toEqual(['ussr']);
        });

        it('removes a selected nation', () => {
            setActivePinia(createPinia());

            const store = useShipsStore();

            store.toggleNations('ussr');
            store.toggleNations('ussr');

            expect(store.selectedNation).toEqual([]);
        });
    });

    describe('toggleType', () => {
        it('adds a ship type', () => {
            setActivePinia(createPinia());

            const store = useShipsStore();

            store.toggleType('Destroyer');
            store.toggleType('Cruiser');

            expect(store.selectedType).toEqual(['Destroyer', 'Cruiser']);
        });

        it('adds several types of ships', () => {
            setActivePinia(createPinia());

            const store = useShipsStore();

            store.toggleType('Destroyer');
            store.toggleType('Cruiser');
            store.toggleType('Battleship');

            expect(store.selectedType).toEqual(['Destroyer', 'Cruiser', 'Battleship']);
        });

        it('removes a selected ship type', () => {
            setActivePinia(createPinia());

            const store = useShipsStore();

            store.toggleType('Destroyer');
            store.toggleType('Destroyer');

            expect(store.selectedType).toEqual([]);
        });

        it('removes a selected ship types', () => {
            setActivePinia(createPinia());

            const store = useShipsStore();

            store.toggleType('Destroyer');
            store.toggleType('Cruiser');
            store.toggleType('Battleship');

            store.toggleType('Destroyer');
            store.toggleType('Cruiser');
            store.toggleType('Battleship');

            expect(store.selectedType).toEqual([]);
        });
    });

    describe('toggleLevel', () => {
        it('adds a level', () => {
            setActivePinia(createPinia());

            const store = useShipsStore();

            store.toggleLevel(10);

            expect(store.selectedLevel).toEqual([10]);
        });

        it('adds several levels', () => {
            setActivePinia(createPinia());

            const store = useShipsStore();

            store.toggleLevel(10);
            store.toggleLevel(9);

            expect(store.selectedLevel).toEqual([10, 9]);
        });

        it('removes a selected level', () => {
            setActivePinia(createPinia());

            const store = useShipsStore();

            store.toggleLevel(10);
            store.toggleLevel(10);

            expect(store.selectedLevel).toEqual([]);
        });

        it('removes a selected levels', () => {
            setActivePinia(createPinia());

            const store = useShipsStore();

            store.toggleLevel(10);
            store.toggleLevel(9);
            store.toggleLevel(10);
            store.toggleLevel(9);

            expect(store.selectedLevel).toEqual([]);
        });
    });

    describe('filteredShips', () => {
     
      it('matches a translated name independently of the current locale', () => {
        setActivePinia(createPinia());
        const store = useShipsStore();
        store.ships = mockShips;
        store.shipSearch = '  敷島  ';
        expect(store.filteredShips.map(ship => ship.name)).toEqual(['PJSB510_Shikishima']);
        store.shipSearch = '   ';
        expect(store.activeFiltersCount).toBe(0);
        expect(store.filteredShips).toHaveLength(4);
      });

      it('keeps competing nations visible and counts only matching tiers', () => {
        setActivePinia(createPinia());
        const store = useShipsStore();
        store.ships = mockShips;
        store.selectedNation = ['usa'];
        expect(store.filterCounts.nations.usa).toBe(3);
        expect(Object.keys(store.filterCounts.nations)).toHaveLength(2);
        store.selectedLevel = [10];
        expect(store.filteredShips).toEqual([]);
        expect(Object.values(store.filterCounts.nations)).toEqual([1]);
        store.shipSearch = 'missing';
        expect(store.filterCounts.nations).toEqual({});
      });

      it('returns all ships without filters', () => {
        setActivePinia(createPinia());
    
        const store = useShipsStore();
    
        store.ships = mockShips;
    
        expect(store.filteredShips).toHaveLength(4);
      });
    
      it('filters ships by nation', () => {
        setActivePinia(createPinia());
    
        const store = useShipsStore();
    
        store.ships = mockShips;
        store.selectedNation = ['usa'];
    
        expect(store.filteredShips).toHaveLength(3);
      });
    
      it('filters ships by type', () => {
        setActivePinia(createPinia());
    
        const store = useShipsStore();
    
        store.ships = mockShips;
        store.selectedType = ['Battleship'];
    
        expect(store.filteredShips).toHaveLength(2);
        expect(store.filteredShips[0].name).toBe('PASB707_California');
      });
    
      it('filters ships by level', () => {
        setActivePinia(createPinia());
    
        const store = useShipsStore();
    
        store.ships = mockShips;
        store.selectedLevel = [5];
    
        expect(store.filteredShips).toHaveLength(1);
        expect(store.filteredShips[0].name).toBe('PASD505_Hill');
      });
    
      it('searches ships by name', () => {
        setActivePinia(createPinia());
    
        const store = useShipsStore();
    
        store.ships = mockShips;
        store.shipSearch = 'california';
    
        expect(store.filteredShips).toHaveLength(1);
        expect(store.filteredShips[0].name).toBe('PASB707_California');
      });
    
      it('combines multiple filters', () => {
        setActivePinia(createPinia());
    
        const store = useShipsStore();
    
        store.ships = mockShips;
        store.selectedNation = ['japan'];
        store.selectedType = ['Battleship'];
        store.selectedLevel = [10];
    
        expect(store.filteredShips).toHaveLength(1);
        expect(store.filteredShips[0].name).toBe('PJSB510_Shikishima');
      });
    });

    describe('sorting', () => {
        it('sorts ships by level ascending', () => {
            setActivePinia(createPinia());
        
            const store = useShipsStore();
        
            store.ships = mockShips;
            store.selectedSort = 'asc';
        
            expect(store.filteredShips.map(ship => ship.level)).toEqual([
              5,
              7,
              9,
              10,
            ]);
          });
        
          it('sorts ships by level descending', () => {
            setActivePinia(createPinia());
        
            const store = useShipsStore();
        
            store.ships = mockShips;
            store.selectedSort = 'desc';
        
            expect(store.filteredShips.map(ship => ship.level)).toEqual([
              10,
              9,
              7,
              5,
            ]);
          });
        });
    
});








// ....