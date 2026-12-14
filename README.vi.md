# Automation Testing Assessment

Framework UI automation bằng WebdriverIO, TypeScript, Node.js, Mocha và Allure cho trang DemoQA Practice Form.

Địa chỉ ứng dụng:

```text
https://demoqa.com/automation-practice-form
```

## Công nghệ sử dụng

- WebdriverIO
- TypeScript với strict mode
- Node.js
- Mocha
- npm
- Allure Reporter
- dotenv
- Zod
- Google Chrome

## Yêu cầu môi trường

- Node.js 24.22.1 hoặc một phiên bản Node.js 24 tương thích
- npm
- Google Chrome
- Windows PowerShell hoặc terminal tương thích

## Cài đặt

```powershell
npm install
Copy-Item .env.example .env
```

Không commit file `.env`. File này có thể chứa credential hoặc cấu hình riêng của từng môi trường.

## Cấu trúc thư mục

```text
AutomationTestingAssessment/
├── .github/
│   └── copilot-instructions.md
├── artifacts/
│   ├── screenshots/
│   ├── allure-results/
│   └── allure-report/
├── assets/
│   └── student-picture.txt
├── src/
│   ├── components/
│   │   └── modal/
│   │       ├── modal.component.ts
│   │       └── modal.locators.ts
│   ├── config/
│   │   ├── base-url/
│   │   ├── env/
│   │   ├── parallel/
│   │   ├── retry/
│   │   └── timeout/
│   ├── constants/
│   │   └── routes.ts
│   ├── core/
│   │   ├── base/
│   │   │   └── BasePage.ts
│   │   └── logger/
│   │       └── test.logger.ts
│   ├── data/
│   │   ├── practice-form/
│   │   │   └── data.json
│   │   └── practice-form.data.ts
│   ├── pages/
│   │   └── practice-form/
│   │       ├── practice-form.locators.ts
│   │       ├── practice-form.page.ts
│   │       └── practice-form.verify.ts
│   ├── types/
│   │   └── practice-form.types.ts
│   └── utils/
│       ├── data/
│       │   └── parallel-data.util.ts
│       ├── wait/
│       │   └── wait.util.ts
│       └── locator.util.ts
├── tests/
│   └── ui/
│       └── practice-form/
│           ├── happy-flow.spec.ts
│           └── unhappy-flow.spec.ts
├── wdio.conf.ts
├── tsconfig.json
├── eslint.config.js
├── prettier.config.js
├── package.json
├── .env.example
├── README.md
└── README.vi.md
```

## Luồng chạy test

1. WebdriverIO đọc `wdio.conf.ts` và biến môi trường.
2. Runner tạo browser capability và worker theo cấu hình.
3. Mocha chạy happy/unhappy spec.
4. Spec lấy dữ liệu qua typed factory.
5. Page Object điều hướng và thao tác form.
6. Verification đọc modal và table để so sánh dữ liệu.
7. Allure ghi step và expected/actual.
8. Khi test fail, screenshot được lưu và attach vào Allure.

## Trách nhiệm từng layer

### `wdio.conf.ts`

Cấu hình chính của WebdriverIO:

- Đường dẫn spec.
- Smoke suite.
- Browser capability.
- Parallel workers.
- Timeout.
- Connection/spec retry.
- Spec và Allure reporter.
- Browser session timeout.
- Screenshot và Allure attachment khi thất bại.

### `src/config/`

Quản lý cấu hình tập trung:

- `base-url/base-url.config.ts`: validate và chuẩn hóa `BASE_URL`.
- `env/environment.ts`: gom cấu hình môi trường.
- `parallel/parallel.config.ts`: đọc `MAX_INSTANCES`.
- `retry/retry.config.ts`: đọc retry cho WebDriver và spec.
- `timeout/timeout.config.ts`: profile timeout theo môi trường và environment override.

### `src/core/base/BasePage.ts`

Base Page cung cấp hành vi dùng chung:

- `open()` và navigation.
- `refresh()` và back.
- `click()`.
- `setValue()`.
- `getText()`.
- `getAttribute()`.
- `isDisplayed()`.

BasePage không chứa locator hoặc workflow nghiệp vụ của DemoQA.

### `src/core/logger/test.logger.ts`

Ghi log cho:

- `[STEP]` test step.
- `[ACTION]` thao tác người dùng.
- `[VERIFY]` expected/actual.
- Allure step.

### `src/utils/wait/wait.util.ts`

Wait utility dùng chung cho toàn framework:

- Đợi element hiển thị.
- Đợi element có thể click.
- Đợi element biến mất.
- Đợi URL thay đổi.
- Đợi text xuất hiện.
- Đợi page load.

Framework không dùng fixed sleep hoặc `browser.pause()` tùy ý.

### `src/pages/practice-form/practice-form.locators.ts`

Chứa tất cả XPath locator của Practice Form:

- First Name, Last Name, Email.
- Gender, Mobile.
- Date of Birth.
- Subjects, Hobbies.
- Picture upload.
- Address, State, City.
- Submit button.

Locator không đặt trong spec.

### `src/pages/practice-form/practice-form.page.ts`

Page Object thực hiện thao tác form:

- Mở trang Practice Form.
- Điền các trường.
- Chọn gender và hobbies.
- Chọn Date of Birth trong date picker.
- Upload picture.
- Chọn State và City.
- Submit form.
- Đọc mobile validation state.

Page Object không chứa assertion. Nghiệp vụ action được gom trong `fillForm()` và `submit()`.

### `src/pages/practice-form/practice-form.verify.ts`

Chứa hàm verification:

- `verifyMobileValidation()` kiểm tra mobile input không hợp lệ.
- `verifySubmissionTable()` kiểm tra title và từng dòng trong success table.
- Mỗi verification ghi expected/actual vào console và Allure.

### `src/components/modal/`

Modal là reusable UI component sau khi submit thành công:

- `modal.locators.ts`: title, close button và table value locator.
- `modal.component.ts`: đọc title/table và đóng modal.

Modal không đại diện toàn bộ Practice Form page.

### `src/types/practice-form.types.ts`

Định nghĩa interface `PracticeFormData`:

- firstName và lastName.
- email.
- gender.
- mobile.
- dateOfBirth.
- subjects và hobbies.
- picturePath.
- address.
- state và city.

### `src/data/practice-form/data.json`

Chứa danh sách valid records cho Practice Form.

Các record không phụ thuộc spec implementation và có thể thêm nhiều data hơn.

### `src/data/practice-form.data.ts`

Đọc JSON, validate bằng Zod và tạo object mới cho mỗi test:

- `getValidPracticeFormDataCount()`.
- `createValidPracticeFormData(index?)`.
- `createPracticeFormDataWithoutMobile(index?)`.

Object và array luôn được copy để tránh thay đổi mutable data chung.

### `src/utils/data/parallel-data.util.ts`

Chọn record cho parallel execution:

1. Numeric index trực tiếp.
2. Worker/capability identifier.
3. Stable spec-title hash.
4. Random fallback.

Cách dùng an toàn:

```ts
createValidPracticeFormData(0);
createPracticeFormDataWithoutMobile(1);
```

## Happy flow

File:

```text
tests/ui/practice-form/happy-flow.spec.ts
```

Flow:

1. Tải environment và data index `0`.
2. Mở Practice Form.
3. Điền tất cả field.
4. Submit.
5. Verify title success modal.
6. Verify toàn bộ dòng trong table với data đã nhập.

## Unhappy flow

File:

```text
tests/ui/practice-form/unhappy-flow.spec.ts
```

Flow:

1. Tải data index `1`.
2. Để mobile là chuỗi rỗng.
3. Điền các field còn lại.
4. Submit.
5. Verify mobile `:invalid`.
6. Verify mobile value rỗng.
7. Verify border chuyển trạng thái lỗi.
8. Verify success modal không xuất hiện.

## Cấu hình `.env`

Tạo file local:

```powershell
Copy-Item .env.example .env
```

Các biến quan trọng:

- `APP_ENV`: local, dev, staging hoặc ci.
- `BASE_URL`: application origin.
- `HEADLESS`: `true` hoặc `false`.
- `MAX_INSTANCES`: số worker chạy song song.
- `CONNECTION_RETRY_COUNT`: retry kết nối WebDriver.
- `SPEC_FILE_RETRIES`: retry spec file.
- `SPEC_FILE_RETRIES_DELAY`: delay trước lần retry.
- `TEST_USERNAME` / `TEST_PASSWORD`: credential tùy chọn, cấu hình cùng nhau.

Timeout:

- `ELEMENT_WAIT_TIMEOUT`
- `LONG_ELEMENT_WAIT_TIMEOUT`
- `PAGE_LOAD_TIMEOUT`
- `SCRIPT_TIMEOUT`
- `API_REQUEST_TIMEOUT`
- `TEST_EXECUTION_TIMEOUT`
- `WEBDRIVER_CONNECTION_TIMEOUT`

Giá trị trong `.env` override timeout profile trong `timeout.config.ts`.

## Chạy test

### Typecheck

```powershell
npm run typecheck
```

### Chạy toàn bộ test

```powershell
npm test
```

### Chạy smoke suite

```powershell
npm run test:smoke
```

### Chạy một spec

```powershell
npm test -- --spec ./tests/ui/practice-form/happy-flow.spec.ts
npm test -- --spec ./tests/ui/practice-form/unhappy-flow.spec.ts
```

### Chạy một test theo tên

```powershell
npm test -- --spec ./tests/ui/practice-form/happy-flow.spec.ts --mochaOpts.grep "should submit successfully"
```

### Chạy parallel

Trong `.env`:

```text
MAX_INSTANCES=2
```

Sau đó:

```powershell
npm run test:smoke
```

### Retry

Ví dụ:

```text
CONNECTION_RETRY_COUNT=3
SPEC_FILE_RETRIES=1
SPEC_FILE_RETRIES_DELAY=1
```

Spec retry là retry toàn bộ file spec sau khi fail. Không phải retry từng assertion hoặc từng action.

## Allure report

### Generate report

```powershell
npm run report
```

### Mở report

```powershell
npm run report:open
```

### Chạy smoke rồi tạo report

```powershell
npm run test:smoke:report
```

### Chạy toàn bộ rồi tạo report

```powershell
npm run test:report
```

Output:

- Raw data: `artifacts/allure-results/`
- HTML report: `artifacts/allure-report/index.html`
- Screenshot: `artifacts/screenshots/`

Test fail sẽ tạo PNG và attach vào Allure.

## Screenshot và log

`afterTest` trong `wdio.conf.ts`:

- Chạy khi test kết thúc.
- Kiểm tra test passed hay failed.
- Tạo thư mục screenshot nếu cần.
- Lưu tên file có timestamp.
- Attach ảnh PNG vào Allure.

`TestLogger` log:

- Step action.
- Expected/actual.
- Allure step.
- Console message.

## Format và lint

```powershell
npm run format
npm run lint
```

## Thêm Page mới

1. Tạo `src/pages/<feature>/`.
2. Tạo `<feature>.locators.ts`.
3. Tạo `<feature>.page.ts` kế thừa `BasePage`.
4. Tạo typed test data trong `src/data/<feature>/`.
5. Tạo verification trong `<feature>.verify.ts`.
6. Tạo spec trong `tests/ui/<feature>/`.
7. Cập nhật smoke suite trong `wdio.conf.ts` nếu cần.

## Thêm reusable component

1. Tạo `src/components/<component>/`.
2. Tạo `<component>.locators.ts`.
3. Tạo `<component>.component.ts`.
4. Chỉ giữ hành vi UI reusable trong component.
5. Không đặt assertion trong component.

## Thêm test data

1. Thêm record vào `src/data/practice-form/data.json`.
2. Cập nhật Zod schema nếu thêm field.
3. Cập nhật `PracticeFormData` interface nếu cần.
4. Factory tạo object mới cho mỗi test.
5. Parallel case dùng index khác nhau để tránh trùng data.

## Checklist trước khi commit

```powershell
npm run typecheck
npm run lint
npm test -- --spec ./tests/ui/practice-form/happy-flow.spec.ts
npm test -- --spec ./tests/ui/practice-form/unhappy-flow.spec.ts
npm run report
```

Nếu thay đổi ảnh hưởng cả hai flow, chạy thêm:

```powershell
npm run test:smoke
```
