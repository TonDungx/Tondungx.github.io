import type { ImageMetadata } from 'astro';
import type { Text } from '../lib/i18n';
import cleandriveApp from '../assets/projects/cleandrive-dark.png';
import cdFull from '../assets/shots/cleandrive-d-full.webp';
import cdM from '../assets/shots/cleandrive-m.webp';
import nabiFull from '../assets/shots/nabi-d-full.webp';
import nabiM from '../assets/shots/nabi-m.webp';
import nabiMFull from '../assets/shots/nabi-m-full.webp';
import amariFull from '../assets/shots/amari-d-full.webp';
import amariM from '../assets/shots/amari-m.webp';
import examD from '../assets/shots/exam-d.webp';
import examM from '../assets/shots/exam-m.webp';
import kipiHome from '../assets/shots/kipi-home.webp';
import kipiHist from '../assets/shots/kipi-hist.webp';
import kipiAdd from '../assets/shots/kipi-add.webp';
import kipiOnb from '../assets/shots/kipi-onb.webp';
import kipiFeature from '../assets/shots/kipi-feature.webp';
import taFull from '../assets/shots/trangan-d-full.webp';
import taHero from '../assets/shots/trangan-hero.webp';
import taM from '../assets/shots/trangan-m.webp';
import taDetail from '../assets/shots/trangan-detail.webp';

/** One challenge in a case study: what was hard, what I did, what changed. */
export type Challenge = { title: Text; problem: Text; approach: Text; result: Text };

export type Project = {
  slug: string;
  name: Text;
  kind: Text;
  when: Text;
  role: Text;
  /** One sentence a non-developer understands. */
  pitch: Text;
  /** Short problem / approach / result for the cards on the home page. */
  card: [Text, Text, Text];
  context: Text;
  challenges: Challenge[];
  stack: string;
  url?: string;
  /** Tall desktop screenshot: pans on hover. Missing for internal systems (diagram instead). */
  shot?: ImageMetadata;
  /** Static image for cards; falls back to `shot`. */
  cover?: ImageMetadata;
  phone?: ImageMetadata;
  /** Shown as a fan of phone screens instead of a browser window (mobile apps). */
  app?: boolean;
  extra?: ImageMetadata[];
};

const same = (s: string): Text => ({ en: s, vi: s });
const tx = (en: string, vi: string): Text => ({ en, vi });

export const projects: Project[] = [
  {
    slug: 'fda-plus',
    name: same('FDA Plus'),
    kind: tx('FPT IS · enterprise platform', 'FPT IS · nền tảng doanh nghiệp'),
    when: tx('2024 – now', '2024 – nay'),
    role: tx('Backend developer, full-stack', 'Backend developer, full-stack'),
    pitch: tx('Supplier invoices go from a mailbox to SAP without anyone typing them in.', 'Hoá đơn nhà cung cấp tự động đi từ hộp thư vào SAP, không ai phải nhập tay.'),
    card: [
      tx('Accountants typed and checked every supplier invoice by hand.', 'Kế toán phải nhập tay và kiểm tra từng hoá đơn của nhà cung cấp.'),
      tx('~30 microservices: read email, recognise XML/PDF, verify with the tax authority, match PO, goods receipt and invoice.', '~30 microservice: nhận email, đọc XML/PDF, kiểm tra với cơ quan thuế, đối soát hoá đơn với đơn mua hàng và phiếu nhập kho.'),
      tx('In use by enterprise clients in retail, FMCG, agriculture and textiles.', 'Đang vận hành cho các doanh nghiệp bán lẻ, FMCG, nông nghiệp và dệt may.'),
    ],
    context: tx(
      'Supplier invoices arrive by email as XML and PDF. Each one must be checked with the tax authority, matched to a purchase order and a goods receipt, then posted to SAP and paid. I work on the backend that automates that chain, and I onboard new clients onto it.',
      'Hoá đơn nhà cung cấp gửi đến qua email dưới dạng XML và PDF. Mỗi hoá đơn cần được kiểm tra với cơ quan thuế, đối chiếu với đơn mua hàng và phiếu nhập kho, rồi mới hạch toán vào SAP và thanh toán. Tôi phụ trách phần backend tự động hoá chuỗi việc này, đồng thời trực tiếp đưa khách hàng mới lên hệ thống.'
    ),
    challenges: [
      {
        title: tx('A tax check that stays up', 'Khâu tra cứu thuế không được gián đoạn'),
        problem: tx('The tax authority site limits traffic, times out and sometimes goes down. Stuck requests tied up every worker.', 'Trang của cơ quan thuế giới hạn lưu lượng, phản hồi chậm, có lúc ngừng hẳn. Chỉ cần vài request bị treo là cả nhóm worker bị kẹt theo.'),
        approach: tx('Token-bucket rate limiter, a circuit breaker, and a timeout on every outbound call.', 'Giới hạn tần suất bằng token bucket, thêm circuit breaker và đặt timeout cho mọi lời gọi ra bên ngoài.'),
        result: tx('A bad hour on the tax site means invoices retry later. The queue keeps moving.', 'Khi trang thuế trục trặc, hoá đơn được thử lại sau, hàng đợi vẫn chạy bình thường.'),
      },
      {
        title: tx('An API banks can trust', 'API ngân hàng đáng tin cậy'),
        problem: tx('Partner banks exchange invoice and payment data that must never travel as plain text.', 'Dữ liệu hoá đơn và thanh toán trao đổi với ngân hàng đối tác không được phép truyền đi ở dạng đọc được.'),
        approach: tx('One external API of ~120 endpoints, every payload encrypted with PGP/JWE.', 'Bộ API ~120 endpoint, toàn bộ dữ liệu được mã hoá bằng PGP/JWE.'),
        result: tx('Partners plug into one shared contract instead of one-off integrations.', 'Các đối tác kết nối theo một chuẩn chung, không phải làm riêng cho từng nơi.'),
      },
      {
        title: tx('Sign in with the company account', 'Đăng nhập bằng tài khoản công ty'),
        problem: tx('Each client already runs its own login system. Another password was not an option.', 'Mỗi khách hàng đã có hệ thống đăng nhập riêng, bắt nhân viên nhớ thêm một mật khẩu nữa thì không hợp lý.'),
        approach: tx('Single sign-on with SAML 2.0 (ADFS) and Keycloak OIDC.', 'Đăng nhập một lần qua SAML 2.0 (ADFS) và Keycloak OIDC.'),
        result: tx('Staff sign in with the account they already have.', 'Nhân viên đăng nhập bằng chính tài khoản công ty đang dùng.'),
      },
      {
        title: tx('Documents no parser could read', 'Những chứng từ không parser nào đọc nổi'),
        problem: tx('Foreign invoices and customs declarations follow no Vietnamese standard.', 'Hoá đơn nước ngoài và tờ khai hải quan không theo chuẩn nào của Việt Nam.'),
        approach: tx('LLM extraction constrained by a JSON Schema, so the output always has the same shape.', 'Dùng LLM để bóc tách, ràng buộc đầu ra theo JSON Schema để dữ liệu luôn đúng một cấu trúc.'),
        result: tx('Clean, structured data from messy paper.', 'Giấy tờ lộn xộn vẫn cho ra dữ liệu sạch, có cấu trúc.'),
      },
      {
        title: tx('Making the database fast again', 'Giúp cơ sở dữ liệu nhanh trở lại'),
        problem: tx('As volume grew, list screens and matching jobs slowed down.', 'Dữ liệu tăng lên, màn hình danh sách và các job đối soát chậm dần.'),
        approach: tx('Indexes designed from real queries, batch writes, more workers behind Gunicorn.', 'Thiết kế index theo các truy vấn thực tế, ghi dữ liệu theo lô, thêm worker cho Gunicorn.'),
        result: tx('Busy screens read from indexes; jobs write in bulk.', 'Màn hình danh sách đọc qua index, các job ghi theo lô.'),
      },
    ],
    stack: 'Python, Flask, FastAPI, MongoDB, Node.js, Docker, OpenShift, Jenkins',
  },
  {
    slug: 'kipi',
    name: same('Kipi'),
    kind: tx('Personal product · Android', 'Sản phẩm cá nhân · Android'),
    when: same('2026'),
    role: tx('Everything: design, code, release', 'Tự làm toàn bộ: thiết kế, lập trình, phát hành'),
    pitch: tx('An Android app that scans a payment QR, opens your bank app, and logs spending from balance notifications.', 'App Android quét mã QR khi thanh toán, mở thẳng app ngân hàng và tự ghi sổ chi tiêu từ thông báo biến động số dư.'),
    card: [
      tx('Nobody knows where the money went by month end, and nobody keeps logging every expense by hand.', 'Cuối tháng chẳng biết tiền đã đi đâu, mà ghi tay từng khoản thì khó ai kiên trì được.'),
      tx('Read balance notifications from the banks you pick and turn each into a ledger line. Scan VietQR and hand it to the bank app.', 'Đọc thông báo biến động số dư từ ngân hàng bạn chọn và tự ghi vào sổ. Quét VietQR rồi chuyển thẳng sang app ngân hàng.'),
      tx('The ledger fills itself. Data stays on the phone, no account needed.', 'Sổ chi tiêu tự cập nhật. Dữ liệu nằm trên máy, không cần tạo tài khoản.'),
    ],
    context: tx(
      'Kipi is a spending ledger that writes itself. It never moves money and never sees bank passwords: it reads the balance notifications you already get, and opens your bank app with the transfer filled in when you scan a QR.',
      'Kipi là cuốn sổ chi tiêu tự ghi. App không tự chuyển tiền và không biết mật khẩu ngân hàng của bạn: nó chỉ đọc những thông báo số dư bạn vẫn nhận hằng ngày, và khi quét QR thì mở app ngân hàng với giao dịch đã điền sẵn.'
    ),
    challenges: [
      {
        title: tx('Every bank opens a QR differently', 'Mỗi ngân hàng nhận QR một kiểu'),
        problem: tx('There is no common way to open a bank app with a transfer filled in. Bank apps also refuse to run while USB debugging is on, so this part can only be tested by hand.', 'Không có chuẩn chung nào để mở app ngân hàng kèm giao dịch điền sẵn. App ngân hàng còn không chạy khi máy bật gỡ lỗi USB, nên phần này chỉ kiểm thử thủ công được.'),
        approach: tx('One route per bank: Techcombank takes the QR image through Android sharing, Vietcombank picks it from an album, other banks get a VietQR deep link.', 'Mỗi ngân hàng một cách: Techcombank nhận ảnh QR qua tính năng chia sẻ của Android, Vietcombank chọn ảnh từ thư viện, các ngân hàng khác dùng deeplink VietQR.'),
        result: tx('Tested on a real phone with Techcombank and Vietcombank.', 'Đã chạy tốt trên máy thật với Techcombank và Vietcombank.'),
      },
      {
        title: tx('A ledger that respects privacy', 'Tự ghi sổ mà vẫn riêng tư'),
        problem: tx('Reading notifications is a sensitive permission.', 'Quyền đọc thông báo là một quyền rất nhạy cảm.'),
        approach: tx('Only notifications from banks the user picked are read; every other app is ignored. No server: the ledger lives on the phone, with optional Google Drive sync.', 'Chỉ đọc thông báo của ngân hàng người dùng chọn, bỏ qua mọi app khác. Không dùng máy chủ: sổ nằm ngay trên điện thoại, nếu muốn có thể đồng bộ qua Google Drive.'),
        result: tx('No sign-up, and Kipi holds nobody’s data.', 'Không cần đăng ký, Kipi không lưu dữ liệu của bất kỳ ai.'),
      },
      {
        title: tx('Private code, public updates', 'Mã nguồn riêng tư, bản cập nhật công khai'),
        problem: tx('The source is private, but users still need updates.', 'Mã nguồn để riêng tư, nhưng người dùng vẫn cần nhận bản cập nhật.'),
        approach: tx('Each push runs tests in GitHub Actions, builds a signed APK and publishes it to a public releases repo. The app checks version.json and installs the update. A separate build goes to Google Play.', 'Mỗi lần push, GitHub Actions chạy test, build APK đã ký và đẩy lên repo phát hành công khai. App đọc version.json để tự cập nhật bản mới. Bản trên Google Play được build riêng.'),
        result: tx('Every push reaches users without manual steps.', 'Push xong là bản mới đến tay người dùng, không cần thao tác thủ công.'),
      },
    ],
    stack: 'Kotlin, Jetpack Compose, GitHub Actions',
    url: 'https://github.com/TonDungx/quickpay-releases',
    cover: kipiFeature,
    phone: kipiHome,
    app: true,
    extra: [kipiHist, kipiAdd, kipiOnb],
  },
  {
    slug: 'cleandrive',
    name: same('CleanDrive'),
    kind: tx('Personal product', 'Sản phẩm cá nhân'),
    when: same('2025 – 2026'),
    role: tx('Everything: design, code, packaging, release', 'Tự làm toàn bộ: thiết kế, lập trình, đóng gói, phát hành'),
    pitch: tx('A Windows disk cleaner that shows why the drive is full, and lets you undo every delete.', 'Ứng dụng dọn ổ đĩa trên Windows: cho bạn biết vì sao ổ đầy, và xoá gì cũng khôi phục lại được.'),
    card: [
      tx('Cleaner apps pick their own targets. People never know what they just lost.', 'Các app dọn dẹp thường tự chọn thứ để xoá, người dùng không biết mình vừa mất những gì.'),
      tx('Read the NTFS master file table directly; find duplicates in three steps: size, partial hash, SHA-256.', 'Đọc thẳng bảng MFT của NTFS; tìm file trùng qua 3 bước: dung lượng, hash một phần, SHA-256.'),
      tx('Nothing is selected for you, and every delete goes to the Recycle Bin or quarantine.', 'Không có gì được chọn sẵn, mọi thứ bị xoá đều vào Thùng rác hoặc khu cách ly.'),
    ],
    context: tx(
      'CleanDrive answers one question on every screen: should this go? It shows what is taking up the disk, says how confident it is about each item, then lets the user decide. English and Vietnamese, Windows first, macOS in beta.',
      'Mỗi màn hình của CleanDrive đều trả lời một câu hỏi: có nên xoá thứ này không? Ứng dụng cho bạn thấy cái gì đang chiếm ổ, nói rõ mức độ chắc chắn của từng mục, rồi để bạn tự quyết định. Hỗ trợ tiếng Việt và tiếng Anh, chạy trên Windows, bản macOS đang thử nghiệm.'
    ),
    challenges: [
      {
        title: tx('Scanning a full drive', 'Quét một ổ đĩa đầy'),
        problem: tx('Asking the OS about every file one by one is slow on a drive with millions of files.', 'Hỏi hệ điều hành thông tin từng file một sẽ rất chậm khi ổ có hàng triệu file.'),
        approach: tx('Read the NTFS master file table directly instead of calling stat per file.', 'Đọc thẳng bảng MFT của NTFS thay vì gọi stat cho từng file.'),
        result: tx('The size of every folder is known without walking the tree.', 'Biết dung lượng từng thư mục mà không phải duyệt toàn bộ cây thư mục.'),
      },
      {
        title: tx('Finding duplicates cheaply', 'Tìm file trùng mà không tốn sức'),
        problem: tx('Hashing every file in full would read the whole disk.', 'Hash toàn bộ mọi file đồng nghĩa với việc đọc lại cả ổ.'),
        approach: tx('Three filters: same size, then a partial hash, then full SHA-256. Photos also get a perceptual hash and a blur check.', 'Ba lớp lọc: cùng dung lượng, rồi hash một phần, rồi SHA-256 đầy đủ. Ảnh có thêm hash cảm quan và kiểm tra ảnh mờ.'),
        result: tx('Only files that really look alike are read end to end.', 'Chỉ file thật sự nghi trùng mới phải đọc hết.'),
      },
      {
        title: tx('Deleting without fear', 'Xoá mà không sợ'),
        problem: tx('A wrong delete means lost personal data.', 'Xoá nhầm là mất dữ liệu của người dùng.'),
        approach: tx('No auto-select button. Every removal goes to the Recycle Bin or quarantine, logged in a hash-chained audit log.', 'Không có nút tự động chọn. Mọi thứ bị xoá đều vào Thùng rác hoặc khu cách ly, và được ghi vào nhật ký chuỗi hash để không ai sửa lén được.'),
        result: tx('Every decision can be undone, and the history cannot be quietly edited.', 'Quyết định nào cũng hoàn tác được, lịch sử không thể bị sửa lén.'),
      },
    ],
    stack: 'Electron, Node.js, PowerShell',
    url: 'https://tondungx.github.io/cleandrive/',
    shot: cdFull,
    phone: cdM,
    extra: [cleandriveApp],
  },
  {
    slug: 'trang-an',
    name: tx('Tràng An Lacquer', 'Sơn mài Tràng An'),
    kind: tx('Freelance · furniture store', 'Freelance · nội thất'),
    when: same('2026'),
    role: tx('Full-stack, deployment', 'Full-stack, triển khai'),
    pitch: tx('A store for handmade lacquerware and furniture: buy from stock, order custom pieces, or ask for a design.', 'Website đồ sơn mài và nội thất thủ công: mua hàng có sẵn, đặt làm theo yêu cầu hoặc nhờ tư vấn thiết kế.'),
    card: [
      tx('One workshop, three ways to sell: ready-made pieces, custom orders, and interior design.', 'Một xưởng, ba cách bán: hàng có sẵn, đặt làm thủ công, tư vấn thiết kế và thi công.'),
      tx('21 screens: catalogue, cart, custom-order form. React SSG, FastAPI, PostgreSQL, and a CMS for the owner.', '21 màn hình gồm danh mục, giỏ hàng, form đặt làm. React SSG, FastAPI, PostgreSQL, kèm CMS cho chủ xưởng.'),
      tx('The owner edits the home page, products and contact details without touching code.', 'Chủ xưởng tự sửa trang chủ, sản phẩm, thông tin liên hệ mà không cần động đến code.'),
    ],
    context: tx(
      'Tràng An makes lacquered vases, trays and furniture by hand. The site sells stock pieces, takes custom orders and design requests, and is built so the workshop can keep its own content up to date.',
      'Tràng An chế tác bình, khay và đồ nội thất sơn mài thủ công. Website vừa bán hàng có sẵn, vừa nhận đơn đặt làm và yêu cầu thiết kế, lại cho xưởng tự cập nhật nội dung.'
    ),
    challenges: [
      {
        title: tx('Three ways to buy, one clear path', 'Ba nhu cầu, mỗi nhu cầu một lối đi'),
        problem: tx('A buyer, a custom-order client and a design client need different flows on the same site.', 'Người mua hàng có sẵn, người đặt làm và người cần thiết kế cần ba luồng khác nhau trên cùng một website.'),
        approach: tx('The home page routes straight to stock or custom work. Stock gets cart and checkout; custom work gets its own request form.', 'Trang chủ dẫn thẳng sang hàng có sẵn hoặc đặt làm. Hàng có sẵn có giỏ hàng, thanh toán; đặt làm có form yêu cầu riêng.'),
        result: tx('Each kind of customer has one obvious way forward.', 'Khách nào cũng biết ngay mình cần đi đâu.'),
      },
      {
        title: tx('Content the owner can change', 'Chủ xưởng tự thay đổi nội dung'),
        problem: tx('Photos and copy come from the workshop and change often.', 'Ảnh và nội dung do xưởng cung cấp, thay đổi thường xuyên.'),
        approach: tx('A CMS that stores each page as JSON with defaults. Adding a field is one line in a schema.', 'CMS lưu nội dung từng trang dưới dạng JSON, có sẵn nội dung mặc định. Thêm một trường mới chỉ cần một dòng trong schema.'),
        result: tx('All 7 home sections, the header and the footer are editable in the admin panel.', 'Cả 7 khối trên trang chủ, header và footer đều chỉnh được trong trang quản trị.'),
      },
    ],
    stack: 'React (Vite SSG), FastAPI, PostgreSQL, Docker, Caddy',
    url: 'https://trang-an.onrender.com/',
    shot: taFull,
    cover: taHero,
    phone: taM,
    extra: [taDetail],
  },
  {
    slug: 'nabi',
    name: same('Đồ Nail Nabi'),
    kind: tx('Freelance · e-commerce', 'Freelance · thương mại điện tử'),
    when: same('2026'),
    role: tx('Full-stack, deployment', 'Full-stack, triển khai'),
    pitch: tx('A bilingual online store for nail tools and supplies, run by the shop itself.', 'Cửa hàng online bán đồ nghề nail, song ngữ, chủ shop tự quản lý.'),
    card: [
      tx('The shop needed its own store: findable on Google, and easy to run promotions on.', 'Cửa hàng cần một website riêng: tìm thấy được trên Google và tự chạy khuyến mãi.'),
      tx('React pages prerendered to static HTML, FastAPI and PostgreSQL behind, an admin panel for the owner.', 'Giao diện React được prerender thành HTML tĩnh, backend FastAPI và PostgreSQL, kèm trang quản trị cho chủ shop.'),
      tx('New orders ping the owner on Discord or Telegram the moment they come in.', 'Có đơn mới là chủ shop nhận thông báo ngay qua Discord hoặc Telegram.'),
    ],
    context: tx(
      'Đồ Nail Nabi sells nail tools and supplies in Hanoi. I built the store end to end: catalogue, cart, promotions, delivery zones and the admin panel, then deployed and maintain it.',
      'Đồ Nail Nabi bán đồ nghề và vật tư nail ở Hà Nội. Tôi làm cửa hàng từ đầu đến cuối: danh mục, giỏ hàng, khuyến mãi, vùng giao hàng và trang quản trị, rồi triển khai và bảo trì.'
    ),
    challenges: [
      {
        title: tx('Being found on Google', 'Để Google tìm thấy cửa hàng'),
        problem: tx('A React app rendered in the browser shows search engines an empty page.', 'Website React render phía trình duyệt thì công cụ tìm kiếm chỉ thấy một trang trống.'),
        approach: tx('Prerender every product page to static HTML at build time (SSG).', 'Prerender từng trang sản phẩm thành HTML tĩnh khi build (SSG).'),
        result: tx('Each product page ships with its content already in the HTML.', 'Trang sản phẩm nào cũng có sẵn nội dung ngay trong HTML.'),
      },
      {
        title: tx('Promotions without calling a developer', 'Chạy khuyến mãi không cần nhờ dev'),
        problem: tx('The owner wanted to run sales herself, any day of the week.', 'Chủ shop muốn tự chạy chương trình giảm giá vào bất cứ lúc nào.'),
        approach: tx('Admin panel with discount codes, flash sales and delivery zones. JWT login and rate limiting.', 'Trang quản trị có mã giảm giá, flash sale, vùng giao hàng. Đăng nhập bằng JWT, có giới hạn tần suất truy cập.'),
        result: tx('The shop sets its own promotions and shipping fees.', 'Shop tự cấu hình khuyến mãi và phí giao hàng.'),
      },
      {
        title: tx('No missed orders', 'Không bỏ sót đơn nào'),
        problem: tx('Orders sat unseen until someone opened the admin panel.', 'Đơn mới cứ nằm im cho đến khi có người mở trang quản trị.'),
        approach: tx('A notification to Discord or Telegram for every new order. Docker Compose, Nginx and Let’s Encrypt on an Ubuntu VPS.', 'Gửi thông báo qua Discord hoặc Telegram cho mỗi đơn mới. Hệ thống chạy Docker Compose, Nginx, Let’s Encrypt trên VPS Ubuntu.'),
        result: tx('The owner sees each order on her phone right away.', 'Chủ shop thấy đơn ngay trên điện thoại.'),
      },
    ],
    stack: 'FastAPI, React, PostgreSQL, Docker, Nginx',
    url: 'https://donailnabi.vn/',
    shot: nabiFull,
    phone: nabiM,
    extra: [nabiMFull],
  },
  {
    slug: 'amari',
    name: same('Amari Academy'),
    kind: tx('Freelance · education', 'Freelance · giáo dục'),
    when: same('2026'),
    role: tx('Full-stack', 'Full-stack'),
    pitch: tx('Website for a nail academy, where anyone can look up a student’s certificate.', 'Website học viện nail, nơi ai cũng có thể tra cứu chứng chỉ của học viên.'),
    card: [
      tx('Students and salons need to check that a certificate is real.', 'Học viên và các tiệm nail cần xác minh chứng chỉ là thật.'),
      tx('A FastAPI and React site with courses, news and a student lookup.', 'Website FastAPI và React: khoá học, tin tức, tra cứu học viên.'),
      tx('Certificates can be checked online, straight from the home page.', 'Tra cứu chứng chỉ trực tuyến ngay từ trang chủ.'),
    ],
    context: tx(
      'Amari is a nail academy in Hanoi. The site presents its courses and products, and lets students, employers and partners look up student records and certificates.',
      'Amari là học viện nail ở Hà Nội. Website giới thiệu khoá học, sản phẩm, đồng thời cho học viên, nhà tuyển dụng và đối tác tra cứu thông tin học viên cùng chứng chỉ.'
    ),
    challenges: [
      {
        title: tx('Proof that a certificate is real', 'Chứng minh chứng chỉ là thật'),
        problem: tx('Paper certificates are easy to fake and hard to check.', 'Chứng chỉ giấy dễ làm giả, khó kiểm tra.'),
        approach: tx('A student lookup backed by the academy’s own records.', 'Trang tra cứu học viên đọc từ dữ liệu của chính học viện.'),
        result: tx('Anyone can verify a student online in a few seconds.', 'Ai cũng có thể kiểm tra thông tin học viên trực tuyến chỉ trong vài giây.'),
      },
      {
        title: tx('One place for everything', 'Gom mọi thứ về một nơi'),
        problem: tx('Courses, products, news and videos lived on scattered social pages.', 'Khoá học, sản phẩm, tin tức, video nằm rải rác trên mạng xã hội.'),
        approach: tx('A single site with courses, products, news, videos and testimonials.', 'Một website gom khoá học, sản phẩm, tin tức, video và cảm nhận học viên.'),
        result: tx('The academy links one address everywhere.', 'Học viện chỉ cần chia sẻ một đường link.'),
      },
    ],
    stack: 'FastAPI, React',
    url: 'https://amarinail.vn/',
    shot: amariFull,
    phone: amariM,
  },
  {
    slug: 'amari-exam',
    name: tx('Amari Exam', 'Amari · Thi'),
    kind: tx('Freelance · online exams', 'Freelance · thi trực tuyến'),
    when: same('2026'),
    role: tx('Full-stack', 'Full-stack'),
    pitch: tx('Certification exams taken online, where a dropped connection never loses an answer.', 'Thi lấy chứng chỉ trực tuyến, rớt mạng cũng không mất đáp án.'),
    card: [
      tx('An online exam cannot lose answers when the connection drops.', 'Thi trực tuyến thì không thể để mất bài chỉ vì rớt mạng.'),
      tx('Every answer is saved to the server the moment it is picked.', 'Lưu từng đáp án lên server ngay khi học viên chọn.'),
      tx('Students sit the exam whenever they are ready, with nothing to install.', 'Học viên thi khi nào sẵn sàng, không cần cài đặt gì.'),
    ],
    context: tx(
      'The exam portal for Amari Academy. Students sign in with their ID number and a password issued by the academy, take the exam, and the result goes into their record.',
      'Cổng thi của Học viện Amari. Học viên đăng nhập bằng số CCCD và mật khẩu do trung tâm cấp, làm bài xong là kết quả vào thẳng hồ sơ.'
    ),
    challenges: [
      {
        title: tx('Never lose an answer', 'Không mất một đáp án nào'),
        problem: tx('Students take the exam on phones and shaky Wi-Fi.', 'Học viên thi bằng điện thoại, Wi-Fi chập chờn.'),
        approach: tx('Save each answer the moment it is picked, not at the end.', 'Lưu từng đáp án ngay khi chọn, không đợi nộp bài.'),
        result: tx('Answers already picked survive a dropped connection.', 'Rớt mạng thì đáp án đã chọn vẫn còn nguyên.'),
      },
      {
        title: tx('Sign-in without sign-up', 'Đăng nhập không cần đăng ký'),
        problem: tx('Students have no accounts, and many forget passwords.', 'Học viên không có tài khoản riêng, nhiều người hay quên mật khẩu.'),
        approach: tx('ID number plus an issued password. A new password can be emailed; the old one works until the new one is used.', 'Đăng nhập bằng số CCCD và mật khẩu được cấp. Có thể nhận mật khẩu mới qua email; mật khẩu cũ vẫn dùng được cho đến khi đăng nhập bằng mật khẩu mới.'),
        result: tx('No registration step between a student and the exam.', 'Học viên vào thi ngay, không phải qua bước đăng ký nào.'),
      },
    ],
    stack: 'FastAPI, React',
    url: 'https://thi.amarinail.vn/',
    shot: examD,
    phone: examM,
  },
];

export const archive: { name: Text; note: Text; what: Text; stack: string }[] = [
  { name: same('InvoiceVerifyCrawler'), note: tx('Company', 'Công ty'), what: tx('Checks invoices on the tax portal through a pool of browsers, with a screenshot as proof.', 'Tra cứu hoá đơn trên cổng thuế bằng nhiều trình duyệt chạy song song, kèm ảnh chụp làm bằng chứng.'), stack: 'C#, Selenium, VietOCR' },
  { name: same('Invoice Downloader'), note: tx('Company', 'Công ty'), what: tx('Downloads invoices from supplier portals, steps defined in JSON.', 'Tải hoá đơn từ cổng của nhà cung cấp, các bước được định nghĩa bằng JSON.'), stack: 'Python, Selenium, OpenCV' },
  { name: same('ConvertPDFService'), note: tx('Company', 'Công ty'), what: tx('HTML to PDF as a small Windows service, no IIS needed.', 'Chuyển HTML sang PDF bằng một Windows Service nhỏ, không cần IIS.'), stack: 'C#, Headless Chrome' },
  { name: tx('Private invitations', 'Thiệp mời riêng tư'), note: tx('Personal', 'Cá nhân'), what: tx('Invitations only people with the link can read.', 'Thiệp mời chỉ người có link mới xem được.'), stack: 'Firebase, Web Crypto' },
];

export const host = (url: string) => new URL(url).host + new URL(url).pathname.replace(/\/$/, '');
export const bySlug = (slug: string) => projects.find(p => p.slug === slug)!;
