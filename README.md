# Orrislate

[Browse the file guide](FILES.md)

**Where did the last ₹7.50 go?** This interactive guide walks through the evidence behind a payment settlement. [Try the demo](https://orrislate.pages.dev/demo.html) or [read the worked example](guide.html).

## Three cases to compare

| Bank record | Evidence to inspect | Decision |
|---|---|---|
| ₹97,992.50 | Fee slip F-08 accounts for ₹7.50 | Match after fees |
| ₹98,000 | Both records show PAY-1049 | Confirm the match |
| No entry in April | Payout scheduled for 1 May | Request the next statement |

## Run the tour

Run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root. Open [the local demo](http://127.0.0.1:8000/demo.html). Switch cases after applying the sample fee. The pending case should still show an unknown difference. With JavaScript off, follow the guide link.

[demo.html](demo.html) supplies the controls and [tour.js](tour.js) holds the examples. The site uses sample records. Sign-in opens a separate service. This repository contains the public site only.
