const links = [
  {
    service: "GitHub",
    account: "short-Coder",
    description: "プログラムや制作したものを公開しています。",
    url: "https://github.com/short-Coder",
    mark: "Git",
  },
  {
    service: "Scratch",
    account: "short-kusa",
    description: "Scratchで作った作品を公開しています。",
    url: "https://scratch.mit.edu/users/short-kusa",
    mark: "S",
    note: "メインアカウント",
  },
  {
    service: "Scratch",
    account: "short-coder",
    description: "Scratchで活動しているサブアカウントです。",
    url: "https://scratch.mit.edu/users/short-code",
    mark: "S",
    note: "サブアカウント",
  },
  {
    service: "note",
    account: "Short-kusa",
    description: "日々考えたことや、いろいろなことを書いています。",
    url: "https://note.com/lucky_coyote2710",
    mark: "n",
  },
];

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="site">
      {/* ヘッダー */}
      <header className="header">
        <div className="header-inner">
          <a href="#" className="site-logo">
            short-kusa
          </a>

          <nav className="navigation" aria-label="メインメニュー">
            <a href="#profile">プロフィール</a>
            <a href="#links">リンク</a>
          </nav>
        </div>
      </header>

      {/* メインビジュアル */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-profile">
            <div className="profile-image">
              SK
            </div>

            <div className="profile-name">
              <span>short-kusa</span>
              <span className="profile-divider"> / </span>
              <span>short-coder</span>
            </div>

            <p className="profile-subtitle">
              同じ人です
            </p>
          </div>

          <div className="hero-main">
            <p className="eyebrow">
              個人ホームページ
            </p>

            <h1>
              こんにちは。
              <br />
              <span>short-kusa</span>です。
            </h1>

            <p className="hero-text">
              プログラミングやScratchなどを使って、
              <br className="pc-only" />
              いろいろなものを作っています。
            </p>

            <a href="#profile" className="primary-button">
              プロフィールを見る
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      {/* プロフィール */}
      <section id="profile" className="content-section">
        <div className="section-inner">
          <div className="section-title">
            <span className="section-number">01</span>

            <div>
              <p className="section-label">PROFILE</p>
              <h2>プロフィール</h2>
            </div>
          </div>

          <div className="profile-layout">
            <div className="profile-intro">
              <p className="large-text">
                はじめまして。
                <br />
                <strong>short-kusa</strong>です。
              </p>

              <p>
                「short-coder」という名前でも活動しています。
                どちらも同じ人物です。
              </p>
            </div>

            <div className="profile-detail">
              <p>
                このサイトでは、自分がインターネット上で
                活動している場所をまとめています。
              </p>

              <p>
                GitHubではプログラムや制作物を公開しています。
                Scratchでは作品を作ったり、公開したりしています。
              </p>

              <p>
                noteでは、日々考えたことや興味を持ったことなどを
                書いています。
              </p>

              <p className="profile-last">
                気になったものがあれば、ぜひ各ページも
                見ていってください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* リンク */}
      <section id="links" className="links-section">
        <div className="section-inner">
          <div className="section-title">
            <span className="section-number">02</span>

            <div>
              <p className="section-label">LINKS</p>
              <h2>活動している場所</h2>
            </div>
          </div>

          <div className="links-list">
            {links.map((link, index) => (
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-item"
                key={link.url}
              >
                <div className="link-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className={`service-mark mark-${link.mark}`}>
                  {link.mark}
                </div>

                <div className="link-info">
                  <div className="link-heading">
                    <h3>{link.service}</h3>

                    {link.note && (
                      <span className="link-badge">
                        {link.note}
                      </span>
                    )}
                  </div>

                  <p className="account-name">
                    {link.account}
                  </p>

                  <p className="link-description">
                    {link.description}
                  </p>
                </div>

                <div className="link-arrow">
                  <ArrowIcon />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 最後のメッセージ */}
      <section className="message-section">
        <div className="message-inner">
          <p className="message-label">
            これからもいろいろ作ります。
          </p>

          <h2>
            気になったら、
            <br />
            のぞいていってください。
          </h2>
        </div>
      </section>

      {/* フッター */}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <p className="footer-name">
              short-kusa / short-coder
            </p>

            <p className="footer-description">
              個人ホームページ
            </p>
          </div>

          <p className="footer-copy">
            © {new Date().getFullYear()} short-kusa
          </p>
        </div>
      </footer>
    </main>
  );
}
