export type Locale = 'vi' | 'sv';
export const APP_NAME = 'My cooking Book';
export const LOCALE_COOKIE = 'skolkok-language';

export function getLocale(value: unknown): Locale {
  return value === 'sv' ? 'sv' : 'vi';
}

export function intlLocale(locale: Locale) {
  return locale === 'sv' ? 'sv-SE' : 'vi-VN';
}

const swedish = new Map(
  `Không thể kết nối. Vui lòng thử lại.|Det gick inte att ansluta. Försök igen.
Tất cả|Alla
Vui lòng chờ sao lưu hoặc khôi phục hoàn tất.|Vänta tills säkerhetskopieringen eller återställningen är klar.
Rời công thức? Những thay đổi chưa lưu sẽ mất.|Vill du lämna receptet? Ändringar som inte sparats går förlorade.
Vui lòng nhập tên món.|Ange rättens namn.
Đang lưu…|Sparar…
Đã lưu công thức.|Receptet har sparats.
Đang tải ảnh…|Laddar upp bild…
Đang tải bộ đọc ảnh…|Laddar textigenkänningen…
Không tải được bộ đọc chữ. Kiểm tra kết nối mạng.|Det gick inte att ladda textigenkänningen. Kontrollera nätanslutningen.
Đang đọc công thức {0}%|Läser receptet {0} %
Không đọc được chữ. Hãy chọn ảnh rõ hơn hoặc nhập thủ công.|Texten gick inte att läsa. Välj en tydligare bild eller skriv in receptet.
Đã đọc ảnh và tách bước nháp. Kiểm tra lại, xóa các dòng nguyên liệu khỏi bước nấu và bổ sung định lượng.|Bilden har lästs in och delats upp i steg. Kontrollera stegen, ta bort ingrediensrader och fyll i mängderna.
Không đọc được ảnh:|Bilden gick inte att läsa:
Đang chuẩn bị tệp công thức…|Förbereder receptfilen…
Đang đóng gói ảnh {0}/{1}…|Lägger till bild {0} av {1}…
Tệp đã sẵn sàng. Bấm Tải tệp công thức để chia sẻ.|Filen är klar. Välj Ladda ner receptfil för att dela den.
Đang tạo ảnh thành phẩm…|Skapar bild av den färdiga rätten…
Nhập tên món và nguyên liệu hoặc bước nấu trước khi tạo ảnh.|Ange rättens namn och ingredienser eller tillagningssteg innan du skapar en bild.
Tạo ảnh AI để thay ảnh thành phẩm trong bản nháp?|Vill du ersätta bilden i utkastet med en AI-bild?
Đã thêm ảnh minh họa AI vào bản nháp. Bấm Lưu công thức để giữ ảnh.|AI-bilden har lagts till i utkastet. Välj Spara recept för att behålla den.
Phân tích lại và thay danh sách nguyên liệu, bước nấu trong bản nháp?|Vill du analysera igen och ersätta ingredienserna och stegen i utkastet?
Đang phân tích công thức…|Analyserar receptet…
Không tìm thấy công thức trong nội dung đã gửi.|Inget recept hittades i det skickade innehållet.
Nhận xét dinh dưỡng (AI):|Näringskommentar (AI):
Cần kiểm tra:|Kontrollera:
Kiểm tra số suất, đơn vị và thứ tự chế biến trước khi lưu.|Kontrollera portionsantal, enheter och tillagningsordning innan du sparar.
Đã điền bản nháp và giữ ảnh thành phẩm hiện có.|Utkastet har fyllts i och den befintliga bilden har behållits.
Đã điền bản nháp. Bổ sung tên món rồi bấm Tạo ảnh thành phẩm bằng AI.|Utkastet har fyllts i. Ange rättens namn och välj Skapa bild med AI.
Đã điền bản nháp và tạo ảnh minh họa AI.|Utkastet har fyllts i och en AI-bild har skapats.
Đã điền bản nháp.|Utkastet har fyllts i.
Bạn có thể thử lại ở mục Ảnh thành phẩm.|Du kan försöka igen under Bild av färdig rätt.
Món hằng ngày|Vardagsrätter
Bánh|Bakning
Sốt|Såser
Salad|Sallader
Trang chủ {0}|{0} startsida
SỔ TAY BẾP CỦA TÔI|MIN KÖKSHANDBOK
KHÔNG GIAN BẾP|KÖKET
Món ăn hằng ngày|Vardagsrätter
Bánh, sốt & salad|Bakning, såser och sallader
Tính nguyên liệu|Beräkna ingredienser
Sao lưu & khôi phục|Säkerhetskopiering och återställning
Hồ sơ của tôi|Min profil
Sổ tay của bạn|Din handbok
Công thức|Recept
Cài đặt|Inställningar
Hồ sơ|Profil
Thư viện|Receptbibliotek
Đăng xuất|Logga ut
Sổ tay riêng tư|Privat handbok
Mở hồ sơ của tôi|Öppna min profil
Đóng thông báo|Stäng meddelandet
Về thư viện|Tillbaka till receptbiblioteket
BIÊN TẬP|REDIGERA
CÔNG THỨC|RECEPT
Công thức mới|Nytt recept
Lưu công thức|Spara recept
Xuất công thức này|Exportera receptet
Tải tệp công thức|Ladda ner receptfil
Chỉnh sửa|Redigera
Thông tin món ăn|Om rätten
Tên món|Rättens namn
Ví dụ: Cá nướng, sốt thì là|Till exempel: ugnsbakad fisk med dillsås
Nhóm món|Kategori
Ngày nấu|Tillagningsdatum
Ghi chú số lượng & lưu ý|Mängder och anteckningar
Số suất thực tế, lượng thành phẩm, dị ứng hoặc lưu ý của bếp…|Faktiskt antal portioner, färdig mängd, allergier eller kökets anteckningar…
Nguyên liệu|Ingredienser
Thêm|Lägg till
Số suất của công thức gốc|Portioner i originalreceptet
Có thể cập nhật sau|Kan fyllas i senare
Ghi nhất quán lượng nguyên liệu sống hoặc sau sơ chế trong ghi chú.|Ange i anteckningarna om mängderna gäller råa eller förberedda ingredienser.
Nguyên liệu {0}|Ingrediens {0}
Tên nguyên liệu|Ingrediensens namn
Khối lượng {0}|Mängd {0}
Lượng|Mängd
Đơn vị {0}|Enhet {0}
cái|st
quả|st
phần|port
Xóa nguyên liệu|Ta bort ingrediens
Quy trình ·|Tillagning ·
bước|steg
Thêm bước|Lägg till steg
Bước {0}|Steg {0}
Mô tả một thao tác rõ ràng…|Beskriv ett tydligt tillagningssteg…
Đưa bước lên|Flytta steget uppåt
Đưa bước xuống|Flytta steget nedåt
Xóa bước|Ta bort steg
Tôi đã kiểm tra công thức và các bước nấu.|Jag har kontrollerat receptet och tillagningsstegen.
Ảnh thành phẩm|Bild av färdig rätt
Thành phẩm|Färdig rätt
Món ăn khi hoàn thành|Så ser den färdiga rätten ut
Đổi ảnh|Byt bild
Thêm ảnh thành phẩm|Lägg till bild av färdig rätt
Tạo lại ảnh bằng AI|Skapa ny bild med AI
Tạo ảnh thành phẩm bằng AI|Skapa bild med AI
Gửi tên món, nguyên liệu và bước nấu đến OpenRouter. Mỗi lượt tạo ảnh dùng credit.|Rättens namn, ingredienser och tillagningssteg skickas till OpenRouter. Varje bild använder krediter.
TỪ ẢNH ĐẾN QUY TRÌNH|FRÅN BILD TILL RECEPT
Nhập công thức từ ảnh|Importera recept från bild
Chụp trang công thức rõ chữ để dễ đối chiếu. Hỗ trợ cả ảnh HEIC từ iPhone.|Fotografera receptet så att texten syns tydligt. HEIC-bilder från iPhone stöds.
Đổi ảnh công thức|Byt receptbild
Chọn hoặc chụp ảnh|Välj eller ta en bild
Ảnh công thức gốc|Bild av originalreceptet
Ngôn ngữ trên ảnh|Språk i bilden
Svenska · Tiếng Thụy Điển|Svenska
Tiếng Việt|Vietnamesiska
English|Engelska
Đọc chữ trong ảnh|Läs texten i bilden
Văn bản hướng dẫn|Recepttext
Hoặc dán công thức ở đây. Giữ phần cách làm, mỗi thao tác trên một dòng.|Du kan också klistra in receptet här. Skriv ett tillagningssteg per rad.
Thay các bước hiện tại bằng văn bản này?|Vill du ersätta tillagningsstegen med den här texten?
Đã tách bước. Kiểm tra số lượng, đơn vị và thứ tự trước khi lưu.|Texten har delats upp i steg. Kontrollera mängder, enheter och ordningsföljd innan du sparar.
Tách thành các bước|Dela upp i steg
Đọc chữ tự động có thể sai. Công cụ tách theo dòng, không tự suy luận kỹ thuật nấu. Nguyên liệu và định lượng nằm ở phần bên trái.|Automatisk textigenkänning kan göra fel. Texten delas upp rad för rad. Ingredienser och mängder fyller du i under Ingredienser.
Phân tích bằng AI|Analysera med AI
OpenRouter đọc công thức rồi tạo ảnh minh họa nếu bạn chưa có ảnh thật. Phân tích và tạo ảnh dùng credit.|OpenRouter läser receptet och skapar en illustration om en egen bild saknas. Analys och bildgenerering använder krediter.
Nhận xét và điểm cần kiểm tra|Kommentarer och kontrollpunkter
Quy trình thực hiện|Tillagning
Đã kiểm tra|Kontrollerat
Bản nháp|Utkast
Chưa có nội dung|Saknar innehåll
Chưa có bước nấu.|Inga tillagningssteg ännu.
Chạm vào từng bước để đánh dấu trong lần nấu này.|Tryck på varje steg för att markera det som klart.
suất gốc|portioner i originalreceptet
Chưa nhập|Saknas
Chưa cập nhật định lượng.|Mängderna har inte fyllts i ännu.
Chưa có ảnh thành phẩm|Ingen bild av den färdiga rätten
Ghi chú của bếp|Kökets anteckningar
Chưa có ghi chú.|Inga anteckningar ännu.
Ngày nấu:|Tillagningsdatum:
Chưa chọn|Inte valt
Xem ảnh công thức gốc|Visa originalreceptet
Xóa công thức này khỏi thư viện?|Vill du ta bort receptet från biblioteket?
Đang xóa công thức…|Tar bort receptet…
Xóa công thức|Ta bort recept
Chưa thiết lập|Inte angivet
Lưu thiết lập|Spara inställningar
CHUẨN BỊ CHO BỮA ĂN|FÖRBERED MÅLTIDEN
1. Chọn công thức|1. Välj recept
Món cần chuẩn bị|Rätt att tillaga
Chọn một món đã lưu|Välj ett sparat recept
2. Số suất|2. Antal portioner
Cách tính|Beräkningssätt
Số suất cần nấu|Antal portioner att tillaga
Hệ số:|Faktor:
chưa nhập|inte angiven
Phần dự phòng (%)|Extra marginal (%)
DANH SÁCH CHUẨN BỊ|FÖRBEREDELSELISTA
suất cần nấu|portioner att tillaga
Chọn công thức để xem nguyên liệu.|Välj ett recept för att se ingredienserna.
Cần nhập số suất gốc trong công thức.|Ange antal portioner i originalreceptet.
Chưa có nguyên liệu trong công thức.|Receptet har inga ingredienser ännu.
Nguyên liệu chưa đặt tên|Ingrediens utan namn
Chưa có định lượng|Mängd saknas
THƯ VIỆN CÔNG THỨC|RECEPTBIBLIOTEK
Thư viện công thức|Receptbibliotek
Những công thức nhỏ làm nên bữa ăn trọn vẹn.|Recepten som gör måltiden komplett.
Xin chào {0}, hôm nay bếp mình nấu gì?|Hej {0}, vad lagar vi i köket idag?
Thêm công thức|Lägg till recept
Công thức đã lưu|Sparade recept
Nhóm món ăn|Receptkategorier
NHẬP CÔNG THỨC TỪ ẢNH|IMPORTERA RECEPT FRÅN BILD
Từ trang giấy|Från papper
đến bữa ăn ngon.|till en god måltid.
Lưu công thức yêu thích, chỉnh từng bước.|Spara dina favoritrecept och redigera varje steg.
Sẵn sàng cho một ngày trong bếp.|Redo för en ny dag i köket.
Nhập từ ảnh|Importera från bild
Rau củ nướng và ngũ cốc trong bếp|Ugnsrostade grönsaker och gryn
Cảm hứng cho bữa ăn mỗi ngày|Inspiration till vardagens måltider
Tìm công thức|Sök recept
Tìm tên món…|Sök efter rättens namn…
Công thức của bạn|Dina recept
công thức đã lưu|sparade recept
Đang tải thư viện…|Laddar receptbiblioteket…
Chưa tải được thư viện|Det gick inte att ladda receptbiblioteket
Thử lại|Försök igen
Chưa định lượng|Mängder saknas
Chưa tìm thấy món này|Inget recept hittades
Trang đầu tiên của sổ tay bếp|Din kökshandbok börjar här
Thử tìm với tên khác.|Prova att söka på ett annat namn.
Thêm công thức đầu tiên bằng ảnh hoặc nhập thủ công. Bạn có thể bổ sung định lượng và ảnh thành phẩm sau.|Lägg till ditt första recept från en bild eller skriv in det själv. Du kan lägga till mängder och en bild av den färdiga rätten senare.
Tạo công thức đầu tiên|Skapa ditt första recept
Công thức lưu trong sổ tay riêng của bạn|Recepten sparas i din privata handbok
Định lượng có thể bổ sung bất cứ lúc nào|Du kan fylla i mängder när som helst
Đang đọc công thức đã lưu…|Läser sparade recept…
Đang sao lưu ảnh {0}/{1}…|Säkerhetskopierar bild {0} av {1}…
Bản sao lưu sẵn sàng: {0} công thức và {1} ảnh. Bấm “Tải tệp sao lưu” để lưu vào thiết bị.|Säkerhetskopian är klar med {0} recept och {1} bilder. Välj Ladda ner säkerhetskopian för att spara filen.
Đang kiểm tra tệp…|Kontrollerar filen…
Chỉ hỗ trợ tệp sao lưu tối đa 50 MB.|Säkerhetskopior får vara högst 50 MB.
Ảnh trong tệp bị hỏng hoặc đã thay đổi. Hãy chọn một bản sao lưu khác.|En bild i filen är skadad eller ändrad. Välj en annan säkerhetskopia.
Một ảnh trong bản sao lưu vượt quá 10 MB.|En bild i säkerhetskopian överskrider 10 MB.
Tệp không phải bản sao lưu JSON hợp lệ.|Filen är ingen giltig JSON-säkerhetskopia.
Tệp không đúng định dạng sao lưu Skolkök hoặc có dữ liệu không hợp lệ.|Filen har fel Skolkök-format eller innehåller ogiltiga uppgifter.
Đang khôi phục ảnh…|Återställer bilder…
Đang khôi phục ảnh {0}/{1}…|Återställer bild {0} av {1}…
Đang lưu công thức…|Sparar recepten…
Nội dung công thức vượt 4 MB. Hãy chia nhỏ tệp sao lưu.|Receptinnehållet överskrider 4 MB. Dela upp säkerhetskopian.
Khôi phục hoàn tất. Đã thêm {0} công thức; công thức hiện có được giữ nguyên.|Återställningen är klar. {0} recept har lagts till. Befintliga recept har behållits.
Bạn có thể bấm khôi phục lại; app không tạo trùng công thức trong lần thử này.|Du kan försöka igen utan att skapa dubbletter för den här importen.
GIỮ MỘT BẢN CHO RIÊNG BẠN|SPARA EN EGEN KOPIA
Tải toàn bộ công thức và ảnh về thiết bị.|Ladda ner alla recept och bilder till din enhet.
Vui lòng giữ trang mở.|Låt sidan vara öppen.
Tạo bản sao lưu|Skapa säkerhetskopia
Bao gồm tên món, các bước, nguyên liệu, ghi chú, ảnh gốc và ảnh thành phẩm.|Innehåller rättens namn, tillagningssteg, ingredienser, anteckningar och bilder.
Chuẩn bị bản sao lưu|Förbered säkerhetskopia
Tải tệp sao lưu|Ladda ner säkerhetskopian
Sau khi tải, kiểm tra tệp trong thư mục tải xuống. Bạn có thể tự lưu tệp này vào Google Drive. App chưa tự động đồng bộ Drive.|Du hittar filen bland dina nedladdningar. Du kan själv spara den på Google Drive.
Nhập công thức hoặc khôi phục|Importera recept eller återställ
Chọn tệp công thức được chia sẻ hoặc bản sao lưu Skolkök. Bạn có thể xem nội dung trước khi nhập.|Välj en delad receptfil eller en säkerhetskopia från Skolkök. Du kan granska innehållet före importen.
Tệp Skolkök (.json)|Skolkök-fil (.json)
Tối đa 500 công thức và 50 MB mỗi bản sao lưu. Ảnh được đóng gói trong tệp, không chỉ lưu đường dẫn.|Högst 500 recept och 50 MB per säkerhetskopia. Bilderna finns med i filen.
ĐÃ KIỂM TRA TỆP|FILEN ÄR KONTROLLERAD
công thức ·|recept ·
ảnh|bilder
Ngày tạo:|Skapad:
Công thức sẽ được thêm dưới dạng bản sao, giữ nguyên tên và nội dung. Công thức đang có trong thư viện không bị ghi đè hoặc xóa.|Recepten läggs till som kopior och behåller namn och innehåll. Dina befintliga recept finns kvar.
Và|Och
công thức khác.|recept till.
Nhập công thức|Importera recept
Khôi phục {0} công thức|Återställ {0} recept
Hủy|Avbryt
Sau mỗi ngày cập nhật công thức, hãy tải một bản sao lưu và giữ lại vài phiên bản gần nhất. Sao lưu hiện được thực hiện khi bạn bấm nút.|Spara en säkerhetskopia när du har uppdaterat recept och behåll gärna några tidigare versioner.
Ảnh đại diện của {0}|Profilbild för {0}
Ảnh đại diện {0}|Profilbild för {0}
KHÔNG GIAN CỦA BẠN|DITT KÖK
Một chút dấu ấn riêng cho sổ tay bếp.|Gör kökshandboken till din egen.
Đã lưu hồ sơ và ảnh đại diện.|Profil och profilbild har sparats.
Tên của bạn|Ditt namn
Sổ tay bếp của tôi|Min kökshandbok
Thông tin cá nhân|Personuppgifter
Tên hiển thị|Visningsnamn
Chọn ảnh đại diện|Välj profilbild
Ảnh vuông sẽ hiển thị đẹp nhất. HEIC, HEIF, JPG, PNG hoặc WebP, tối đa 10 MB.|En kvadratisk bild passar bäst. HEIC, HEIF, JPG, PNG eller WebP, högst 10 MB.
Dùng chữ cái thay cho ảnh|Använd initialer
Lưu hồ sơ|Spara profil
Bấm lưu để áp dụng thay đổi.|Spara för att tillämpa ändringarna.
Email|E-post
Mật khẩu|Lösenord
Đăng nhập|Logga in
Đang đăng nhập…|Loggar in…
Sổ tay bếp của bạn.|Din egen kökshandbok.
Bản Vercel đang được kết nối dữ liệu. Bạn hãy tiếp tục sử dụng|Vercel-versionen inväntar databasanslutning. Använd
sổ tay hiện tại|den nuvarande handboken
Đang tải {0}…|Laddar {0}…
Ngôn ngữ giao diện|Gränssnittsspråk
Email hoặc mật khẩu không đúng.|Fel e-postadress eller lösenord.
Tệp chứa quá nhiều công thức cho một lần khôi phục (tối đa 4 MB nội dung, không tính ảnh). Hãy chia nhỏ tệp.|Filen innehåller för många recept för en återställning (högst 4 MB receptinnehåll, exklusive bilder). Dela upp filen.
Mã công thức bị trùng.|Recept-ID förekommer flera gånger.
Ảnh chưa được tải lên đầy đủ.|Alla bilder har inte laddats upp.
Dữ liệu sao lưu không hợp lệ.|Säkerhetskopian innehåller ogiltiga uppgifter.
Yêu cầu tải ảnh không hợp lệ.|Ogiltig begäran om bilduppladdning.
Chọn ảnh HEIC, HEIF, JPG, PNG hoặc WebP, tối đa 10 MB.|Välj en HEIC-, HEIF-, JPG-, PNG- eller WebP-bild på högst 10 MB.
Tài khoản chưa được cấp quyền tải ảnh trong sổ tay.|Kontot har inte behörighet att ladda upp bilder.
Không tìm thấy kho ảnh của sổ tay trong Supabase.|Handbokens bildlagring hittades inte i Supabase.
Supabase từ chối quyền ghi vào kho ảnh của sổ tay.|Supabase nekade åtkomst till bildlagringen.
Supabase chưa cấp được đường dẫn tải ảnh. Vui lòng thử lại.|Supabase kunde inte skapa en uppladdningslänk. Försök igen.
Tên hoặc ảnh không hợp lệ.|Namnet eller bilden är ogiltig.
Ảnh chưa tải lên thành công.|Bilden har inte laddats upp.
Yêu cầu không hợp lệ.|Ogiltig begäran.
Tài khoản chưa được cấp quyền sử dụng sổ tay.|Kontot har inte behörighet att använda handboken.
Tính năng AI chưa được kết nối OpenRouter.|AI-funktionen är inte ansluten till OpenRouter.
Hãy chọn ảnh hoặc nhập công thức tối đa 24.000 ký tự.|Välj en bild eller skriv ett recept på högst 24 000 tecken.
Không đọc được ảnh công thức đã tải lên.|Det gick inte att läsa den uppladdade receptbilden.
Ảnh phải là JPG, PNG hoặc WebP dưới 10 MB.|Bilden måste vara en JPG-, PNG- eller WebP-fil under 10 MB.
OpenRouter chưa phản hồi. Vui lòng thử lại.|OpenRouter svarade inte. Försök igen.
OpenRouter chưa đủ credit để phân tích.|Det finns inte tillräckligt med OpenRouter-krediter för analysen.
OpenRouter đang giới hạn lượt phân tích. Hãy thử lại sau.|OpenRouter begränsar antalet analyser just nu. Försök senare.
OpenRouter từ chối yêu cầu. Hãy kiểm tra API key và model đã cấu hình.|OpenRouter avvisade begäran. Kontrollera API-nyckeln och den valda modellen.
Kết quả phân tích chưa đầy đủ. Hãy thử với công thức ngắn hơn hoặc ảnh rõ hơn.|Analysen blev inte komplett. Försök med ett kortare recept eller en tydligare bild.
Yêu cầu tạo ảnh không hợp lệ.|Ogiltig begäran om att skapa en bild.
Tài khoản chưa được cấp quyền tạo và lưu ảnh.|Kontot har inte behörighet att skapa och spara bilder.
Tính năng tạo ảnh chưa được kết nối OpenRouter.|Bildfunktionen är inte ansluten till OpenRouter.
Nhập tên món cùng ít nhất một nguyên liệu hoặc một bước nấu.|Ange rättens namn och minst en ingrediens eller ett tillagningssteg.
Kho ảnh chưa sẵn sàng để lưu ảnh thành phẩm.|Bildlagringen kan inte spara bilden just nu.
OpenRouter chưa phản hồi khi tạo ảnh. Vui lòng thử lại.|OpenRouter svarade inte när bilden skulle skapas. Försök igen.
OpenRouter chưa đủ credit để tạo ảnh.|Det finns inte tillräckligt med OpenRouter-krediter för att skapa bilden.
OpenRouter đang giới hạn lượt tạo ảnh. Hãy thử lại sau.|OpenRouter begränsar bildgenerering just nu. Försök senare.
OpenRouter chưa tạo được ảnh thành phẩm. Hãy thử lại sau.|OpenRouter kunde inte skapa bilden. Försök igen senare.
OpenRouter không trả về ảnh hợp lệ.|OpenRouter returnerade ingen giltig bild.
Ảnh AI vượt giới hạn lưu trữ.|AI-bilden överskrider lagringsgränsen.
Đã tạo ảnh nhưng chưa lưu được vào Supabase.|Bilden skapades men kunde inte sparas i Supabase.
Công thức không hợp lệ.|Receptet är ogiltigt.
Định lượng không hợp lệ.|Portionsuppgifterna är ogiltiga.
Số lượng không hợp lệ|Ogiltig mängd
Bản sao lưu có mã công thức trùng nhau.|Säkerhetskopian innehåller dubbla recept-ID:n.
Bản sao lưu có ảnh trùng mã.|Säkerhetskopian innehåller dubbla bild-ID:n.
Bản sao lưu vượt quá 50 MB.|Säkerhetskopian är större än 50 MB.
Bản sao lưu thiếu ảnh của công thức:|Säkerhetskopian saknar en bild för receptet:
Không tải được ảnh trong công thức. Vui lòng thử lại.|Det gick inte att ladda ner en receptbild. Försök igen.
Tệp vượt giới hạn 50 MB.|Filen överskrider gränsen på 50 MB.
Vui lòng nhập tên.|Ange ett namn.
Không thể lưu hoặc tải dữ liệu. Vui lòng thử lại.|Det gick inte att spara eller ladda data. Försök igen.
Bản Vercel chưa kết nối dữ liệu. Vui lòng tiếp tục dùng app hiện tại.|Vercel-versionen saknar databasanslutning. Använd den nuvarande appen.
Vui lòng đăng nhập lại.|Logga in igen.
Tài khoản này không có quyền truy cập sổ tay.|Kontot har inte behörighet att öppna handboken.
Chọn ảnh có dung lượng tối đa 10 MB.|Välj en bild på högst 10 MB.
Chọn ảnh HEIC, HEIF, JPG, PNG hoặc WebP.|Välj en HEIC-, HEIF-, JPG-, PNG- eller WebP-bild.
Không thể đọc ảnh HEIC này. Hãy thử một ảnh khác hoặc xuất ảnh sang JPG.|Den här HEIC-bilden gick inte att läsa. Välj en annan bild eller exportera den som JPG.
Không thể tạo ảnh JPG từ tệp HEIC này.|Det gick inte att skapa en JPG-bild från HEIC-filen.
Ảnh JPG sau khi chuyển đổi vượt quá 10 MB. Hãy chọn ảnh nhỏ hơn.|Den konverterade JPG-bilden är större än 10 MB. Välj en mindre bild.
Không thể tải ảnh.|Det gick inte att ladda upp bilden.
Tải ảnh chưa thành công. Vui lòng thử lại.|Bilden kunde inte laddas upp. Försök igen.
Thiếu dữ liệu phản hồi. Vui lòng thử lại.|Svaret saknar data. Försök igen.
Failed to fetch|Nätverksfel. Försök igen.
Load failed|Nätverksfel. Försök igen.
Forbidden|Åtkomst nekad.
Đang tải mục này…|Läser in…
Tải thêm công thức|Läs in fler recept
Gợi ý bữa tối|Middagstips
Bữa tối|Middag
Yêu thích|Favoriter
Điều hướng chính|Huvudmeny
Tài khoản|Konto
Bắt đầu nấu|Börja laga
Danh sách đi chợ|Inköpslista
Thêm hộp cơm|Lägg till matlåda
Bữa tối và hộp cơm|Middag och matlådor
Suất bữa tối|Portioner till middagen
Hộp cơm mang theo|Antal matlådor
{0} suất tối + 1 hộp cơm = {1} suất|{0} till middagen + 1 matlåda = {1} portioner
{0} suất tối + {1} hộp cơm = {2} suất|{0} till middagen + {1} matlådor = {2} portioner
Tổng cộng {0} suất|Totalt {0} portioner
Nhập số suất tối và số hộp cơm hợp lệ.|Ange ett giltigt antal middagsportioner och matlådor.
Nhập số suất gốc trong công thức để tính lượng cho bữa tối và hộp cơm.|Fyll i antalet portioner i originalreceptet för att beräkna mängden till middagen och matlådorna.
Chia riêng 1 hộp cơm cho ngày mai.|Lägg undan en matlåda till i morgon.
Chia riêng {0} hộp cơm cho ngày mai.|Lägg undan {0} matlådor till i morgon.
Dinh dưỡng mỗi suất|Näring per portion
Ước tính kcal bằng AI|Uppskatta kcal med AI
Gợi ý lượng còn thiếu|Föreslå mängder som saknas
Gửi công thức và ảnh gốc nếu có đến OpenRouter. Mỗi lượt dùng credit.|Receptet och eventuell originalbild skickas till OpenRouter. Varje förslag använder krediter.
Đang gợi ý định lượng…|Tar fram mängdförslag…
Chưa thể gợi ý lượng còn thiếu. Vui lòng thử lại.|Kunde inte föreslå mängder. Försök igen.
Cần từ 1 đến 40 nguyên liệu để gợi ý định lượng.|Mängdförslag kräver mellan 1 och 40 ingredienser.
Tìm thấy định lượng trong công thức|Mängden hittades i receptet
Lượng khởi đầu do AI đề xuất|Startmängd föreslagen av AI
Nêm vừa ăn|Smaka av
Giữ ghi chú nêm vừa ăn|Behåll noteringen om att smaka av
Nêm vừa ăn. Nhập lượng đã dùng nếu bạn có cân.|Smaka av. Fyll i mängden du använde om du vägde den.
Chưa đủ thông tin để đề xuất lượng.|Underlaget räcker inte för ett mängdförslag.
Kiểm tra lượng cho mẻ gốc. Bạn có thể sửa hoặc xóa mỗi số trước khi áp dụng.|Kontrollera mängderna för hela originalreceptet. Du kan ändra eller rensa varje värde innan du använder det.
Không đọc được ảnh gốc. Gợi ý dựa trên nội dung công thức đã nhập.|Originalbilden kunde inte läsas. Förslagen bygger på den inskrivna recepttexten.
Khi áp dụng, muối và tiêu trong cùng một dòng sẽ được tách riêng.|När du använder förslaget delas salt och peppar på samma rad upp.
Áp dụng vào công thức|Använd i receptet
Đã cập nhật nguyên liệu trong bản nháp. Bạn có thể tính lại kcal rồi lưu công thức.|Ingredienserna har uppdaterats i utkastet. Du kan beräkna kcal igen och sedan spara receptet.
Gửi tên và định lượng nguyên liệu đến OpenRouter khi bấm nút. Mỗi lượt dùng credit.|Ingrediensernas namn och mängder skickas till OpenRouter när du trycker på knappen. Varje uppskattning använder krediter.
Đang ước tính kcal…|Beräknar kcal…
Chưa thể ước tính kcal.|Kunde inte uppskatta energin.
Chưa đủ dữ liệu để tính kcal cho cả món. Kiểm tra các nguyên liệu bên dưới.|Det saknas data för att beräkna energin för hela rätten. Kontrollera ingredienserna nedan.
Ước tính {0} kcal mỗi suất, chưa tính tiêu.|Cirka {0} kcal per portion, utan peppar.
Ước tính {0} kcal mỗi suất|Cirka {0} kcal per portion
Xem cách tính theo nguyên liệu|Visa beräkningen per ingrediens
Chưa có khối lượng để tính kcal|Vikt saknas för energiberäkningen
Chưa tìm được dữ liệu kcal phù hợp|Passande energidata saknas
Dữ liệu dinh dưỡng từ|Näringsdata från
Dùng kcal ước tính|Använd uppskattat värde
Nguồn của kcal ước tính|Källa för uppskattat energivärde
Chưa tải được dữ liệu Livsmedelsverket.|Kunde inte läsa in Livsmedelsverkets data.
Chưa nhận diện được nguyên liệu bằng AI. Vui lòng thử lại.|AI kunde inte matcha ingredienserna. Försök igen.
Cần số suất gốc và từ 1 đến 40 nguyên liệu để ước tính.|Fyll i antalet originalportioner och mellan 1 och 40 ingredienser.
Cần nhập định lượng cho nguyên liệu trước khi ước tính.|Fyll i mängderna för ingredienserna för att beräkna energin.
Nhập số liệu bạn có cho một suất. Có thể để trống mục chưa biết.|Fyll i värdena för en portion. Lämna det du inte vet tomt.
Chưa có số liệu dinh dưỡng. Bấm Chỉnh sửa để bổ sung.|Näringsvärden saknas. Välj Redigera för att lägga till dem.
Năng lượng|Energi
Chất đạm|Protein
Carbohydrate|Kolhydrater
Chất béo|Fett
Chất xơ|Fiber
Về công thức|Tillbaka till receptet
Bước {0} / {1}|Steg {0} av {1}
Quay lại|Föregående
Tiếp theo|Nästa
Xem nguyên liệu|Visa ingredienser
Ẩn nguyên liệu|Dölj ingredienser
Số người ăn|Antal portioner
Nấu xong|Klar
Nấu xong rồi!|Maten är klar!
Chúc bạn ngon miệng!|Smaklig måltid!
Danh sách đang hiển thị lượng gốc của công thức.|Listan visar mängderna i originalreceptet.
Chưa tải được món yêu thích|Det gick inte att läsa in favoriter
Mở một công thức rồi bấm Yêu thích để lưu món tại đây.|Öppna ett recept och tryck på Favoriter för att spara det här.
Chọn từ các công thức bạn đã lưu trong sổ tay.|Välj bland recepten du har sparat i din handbok.
Tối nay bạn muốn ăn gì?|Vad vill du äta ikväll?
Loại món|Typ av rätt
Món chính và salad|Huvudrätter och sallader
Món chính|Huvudrätter
Nguyên liệu bạn có (không bắt buộc)|Ingredienser du har hemma (valfritt)
Ví dụ: cá hồi, khoai tây|Till exempel: lax, potatis
Chưa tìm thấy món phù hợp. Hãy đổi loại món hoặc thử nguyên liệu khác.|Inga passande recept hittades. Byt typ av rätt eller prova andra ingredienser.
Lưu một món chính hoặc salad để bắt đầu nhận gợi ý bữa tối.|Spara en huvudrätt eller sallad för att få middagstips.
Món có thể nấu tối nay|Rätter att laga ikväll
Xem gợi ý khác|Visa fler tips
Có sẵn: {0}|Finns hemma: {0}
Xóa nguyên liệu đã nhập|Rensa ingrediensfältet
Mở công thức: {0}|Öppna recept: {0}
Xem công thức|Visa recept
Vòng quay bữa tối|Middagshjulet
Để vòng quay chọn giúp bạn một món.|Låt hjulet välja en rätt åt dig.
Quay chọn món|Snurra hjulet
Đang quay…|Snurrar…
Quay món khác|Snurra igen
Tối nay ăn|Kvällens rätt
Tối nay ăn: {0}|Kvällens rätt: {0}
Phóng to ảnh món {0}|Förstora bilden av {0}
Đóng ảnh|Stäng bilden
Thu nhỏ|Zooma ut
Phóng to|Zooma in
Ảnh vừa màn hình|Anpassa bilden till skärmen
Tính lượng nguyên liệu theo số suất bạn muốn nấu.|Beräkna ingredienserna utifrån hur många portioner du vill laga.
Công thức gốc: {0} suất|Originalrecept: {0} portioner
Nhập số suất bạn muốn nấu.|Ange hur många portioner du vill laga.
Thời gian nấu không tự thay đổi khi đổi số suất.|Tillagningstiden ändras inte automatiskt när du ändrar antalet portioner.`.split('\n').map(line => {
    const separator = line.indexOf('|');
    return [line.slice(0, separator), line.slice(separator + 1)] as const;
  }),
);

const dynamicMessages = [
  [/^Đang đọc công thức (\d+)%$/, 'Đang đọc công thức {0}%'],
  [/^Đang đóng gói ảnh (\d+)\/(\d+)…$/, 'Đang đóng gói ảnh {0}/{1}…'],
  [/^Đang sao lưu ảnh (\d+)\/(\d+)…$/, 'Đang sao lưu ảnh {0}/{1}…'],
  [/^Đang khôi phục ảnh (\d+)\/(\d+)…$/, 'Đang khôi phục ảnh {0}/{1}…'],
  [/^Bản sao lưu sẵn sàng: (\d+) công thức và (\d+) ảnh\. Bấm “Tải tệp sao lưu” để lưu vào thiết bị\.$/,
    'Bản sao lưu sẵn sàng: {0} công thức và {1} ảnh. Bấm “Tải tệp sao lưu” để lưu vào thiết bị.'],
  [/^Khôi phục hoàn tất\. Đã thêm (\d+) công thức; công thức hiện có được giữ nguyên\.$/,
    'Khôi phục hoàn tất. Đã thêm {0} công thức; công thức hiện có được giữ nguyên.'],
] as const;

const messageSuffixes = [
  'Kiểm tra số suất, đơn vị và thứ tự chế biến trước khi lưu.',
  'Bạn có thể thử lại ở mục Ảnh thành phẩm.',
  'Bạn có thể bấm khôi phục lại; app không tạo trùng công thức trong lần thử này.',
  'Vui lòng giữ trang mở.',
];

function swedishMessage(key: string): string | undefined {
  const exact = swedish.get(key);
  if (exact !== undefined) return exact;

  for (const suffix of messageSuffixes) {
    if (key.endsWith(' ' + suffix)) {
      return translate('sv', key.slice(0, -suffix.length - 1)) + ' ' + swedish.get(suffix);
    }
  }
  for (const prefix of ['Không đọc được ảnh:', 'Bản sao lưu thiếu ảnh của công thức:']) {
    if (key.startsWith(prefix + ' ')) {
      return swedish.get(prefix) + ' ' + translate('sv', key.slice(prefix.length + 1));
    }
  }
  for (const [pattern, template] of dynamicMessages) {
    const match = key.match(pattern);
    if (match) return translate('sv', template, ...match.slice(1));
  }
}

export function translate(locale: Locale, text: string, ...values: Array<string | number>) {
  const key = text.trim().replace(/\s+/g, ' ');
  const template = locale === 'sv' ? swedishMessage(key) ?? text : text;
  return template.replace(/\{(\d+)\}/g, (placeholder, index: string) => {
    const value = values[Number(index)];
    return value === undefined ? placeholder : String(value);
  });
}

export function recipeDateLabel(value: string, locale: Locale) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const date = new Date(value + 'T00:00:00Z');
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(intlLocale(locale), {dateStyle: 'medium', timeZone: 'UTC'}).format(date);
}
