"use client";

import { useState } from "react";

const navItems = [
  ["#trust", "专业保障"],
  ["#services", "洗护服务"],
  ["#environment", "门店环境"],
  ["#reviews", "客户口碑"],
  ["#contact", "联系我们"],
];

const trustItems = [
  {
    title: "专业洗护",
    text: "护理师按体型、毛量和皮肤状态制定清洁与吹干方案。",
    icon: (
      <>
        <path d="M12 3l7 4v5c0 4.5-2.8 7.8-7 9-4.2-1.2-7-4.5-7-9V7l7-4z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
  {
    title: "低敏用品",
    text: "使用温和配方洗护用品，降低皮肤敏感和过度清洁风险。",
    icon: (
      <>
        <path d="M12 2v20" />
        <path d="M18 7c-4 0-6 2-6 6 4 0 6-2 6-6z" />
        <path d="M6 8c4 0 6 2 6 6-4 0-6-2-6-6z" />
      </>
    ),
  },
  {
    title: "透明护理",
    text: "护理前确认需求，护理后反馈皮肤、耳朵和毛发状态。",
    icon: (
      <>
        <path d="M4 4h16v16H4z" />
        <path d="M8 9h8" />
        <path d="M8 13h5" />
        <path d="M8 17h8" />
      </>
    ),
  },
  {
    title: "独立烘干",
    text: "分区烘干减少交叉干扰，胆小宠物可安排更安静时段。",
    icon: (
      <>
        <path d="M4 12h16" />
        <path d="M12 4v16" />
        <path d="M7 7c2 0 3 1 3 3" />
        <path d="M17 17c-2 0-3-1-3-3" />
      </>
    ),
  },
];

const services = [
  {
    title: "基础洗护",
    text: "清洁、吹干、基础梳理、耳眼清洁和脚底修剪。",
    price: "￥88",
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85",
    alt: "两只宠物犬在户外散步",
  },
  {
    title: "精致护理",
    text: "适合长毛、毛量大或需要深度梳理的宠物。",
    price: "￥168",
    image:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=85",
    alt: "宠物犬洗护后的蓬松毛发",
  },
  {
    title: "猫咪专属",
    text: "减少等待和噪音刺激，按猫咪情绪调整护理节奏。",
    price: "￥198",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85",
    alt: "猫咪安静地看向镜头",
  },
  {
    title: "幼宠适应",
    text: "第一次洗护采用更短流程，帮助幼宠建立安全感。",
    price: "￥128",
    image:
      "https://images.unsplash.com/photo-1601758177266-bc599de87707?auto=format&fit=crop&w=900&q=85",
    alt: "幼犬趴在柔软毯子中",
  },
];

const steps = [
  ["到店评估", "确认体型、皮肤、毛结、情绪和护理禁忌。"],
  ["温和清洁", "按状态选择洗护用品，重点部位轻柔处理。"],
  ["吹干梳理", "分层吹干、梳开浮毛，减少潮湿和打结。"],
  ["护理反馈", "反馈皮毛状态，并给出居家护理建议。"],
];

const reviews = [
  ["“第一次没有发抖。”", "我家狗狗很怕吹风，这次护理师一直在安抚，结束后还告诉我耳朵有点红，特别细心。", "林女士 · 柯基主人", "林"],
  ["“猫咪洗完状态很好。”", "猫咪专属时段很安静，没有和狗狗混在一起等。回家以后毛很蓬松，也没有应激躲起来。", "周先生 · 布偶猫主人", "周"],
  ["“流程透明，价格清楚。”", "护理前会先看毛结和皮肤，费用确认后再开始，不会临时加一堆项目，体验很舒服。", "许女士 · 贵宾犬主人", "许"],
];

function PawIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5.5" cy="9" r="2.2" />
      <circle cx="10" cy="5.8" r="2.2" />
      <circle cx="14" cy="5.8" r="2.2" />
      <circle cx="18.5" cy="9" r="2.2" />
      <path d="M7.5 16.7c.7-3 2.2-5.1 4.5-5.1s3.8 2.1 4.5 5.1c.4 1.8-.9 3.3-2.7 2.6-1.1-.4-2.5-.4-3.6 0-1.8.7-3.1-.8-2.7-2.6z" />
    </svg>
  );
}

function LineIcon({ children }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  function showWechat() {
    setToastVisible(true);
    window.clearTimeout(window.__warmPawsToastTimer);
    window.__warmPawsToastTimer = window.setTimeout(() => setToastVisible(false), 2800);
  }

  return (
    <>
      <div className="page">
        <header className="site-header">
          <div className="container nav">
            <a className="brand" href="#top" aria-label="暖爪宠物洗护首页">
              <span className="brand-mark" aria-hidden="true">
                <PawIcon />
              </span>
              暖爪宠物洗护
            </a>

            <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} id="navLinks" aria-label="主导航">
              {navItems.map(([href, label]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              ))}
            </nav>

            <div className="nav-actions">
              <a className="btn btn-primary" href="tel:13800008888">
                电话预约
              </a>
              <button
                className="menu-toggle"
                type="button"
                aria-controls="navLinks"
                aria-expanded={menuOpen}
                aria-label="打开导航菜单"
                onClick={() => setMenuOpen((value) => !value)}
              >
                <LineIcon>
                  <path d="M4 6h16" />
                  <path d="M4 12h16" />
                  <path d="M4 18h16" />
                </LineIcon>
              </button>
            </div>
          </div>
        </header>

        <main id="top">
          <section className="hero">
            <div className="container hero-grid">
              <div>
                <p className="eyebrow">温暖专业的宠物护理空间</p>
                <h1>让每一次洗护，都像被认真照顾。</h1>
                <p className="hero-copy">
                  暖爪宠物洗护为犬猫提供低敏清洁、皮毛护理、独立烘干和到店评估。我们重视宠物情绪，也重视你看得见的安心。
                </p>
                <div className="hero-actions">
                  <a className="btn btn-primary" href="tel:13800008888">
                    立即电话预约
                  </a>
                  <button className="btn btn-secondary" type="button" onClick={showWechat}>
                    微信咨询
                  </button>
                </div>
                <div className="hero-stats" aria-label="门店亮点">
                  <div className="stat">
                    <strong>4.9</strong>
                    <span>客户满意评分</span>
                  </div>
                  <div className="stat">
                    <strong>1v1</strong>
                    <span>护理师全程跟进</span>
                  </div>
                  <div className="stat">
                    <strong>20:00</strong>
                    <span>每日营业至晚间</span>
                  </div>
                </div>
              </div>

              <article className="hero-card" aria-label="门店洗护氛围">
                <div className="hero-photo">
                  <img
                    src="https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=1200&q=85"
                    alt="护理师正在温柔照顾宠物犬"
                  />
                </div>
                <div className="hero-card-info">
                  <div>
                    <h2>暖爪护理日</h2>
                    <p>到店先做皮毛状态评估，再匹配洗护用品和吹干方式。</p>
                  </div>
                  <span className="open-badge">今日可预约</span>
                </div>
              </article>
            </div>
          </section>

          <section className="section" id="trust">
            <div className="container">
              <div className="section-head">
                <h2>专业不是冷冰冰，是每一步都有交代。</h2>
                <p>从用品、流程到反馈，我们把宠物洗护拆成可被确认的细节，让主人放心，也让宠物更少紧张。</p>
              </div>

              <div className="trust-grid">
                {trustItems.map((item) => (
                  <article className="trust-item" key={item.title}>
                    <span className="icon" aria-hidden="true">
                      <LineIcon>{item.icon}</LineIcon>
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section section-alt" id="services">
            <div className="container">
              <div className="section-head">
                <h2>按宠物状态选择服务，不强推复杂项目。</h2>
                <p>以下为示例价格，具体费用会根据体型、毛量、打结程度和护理需求确认。</p>
              </div>

              <div className="services-grid">
                {services.map((service) => (
                  <article className="service-card" key={service.title}>
                    <div className="service-image">
                      <img src={service.image} alt={service.alt} />
                    </div>
                    <div className="service-body">
                      <h3>{service.title}</h3>
                      <p>{service.text}</p>
                      <div className="price">
                        {service.price} <small>起</small>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section" id="environment">
            <div className="container">
              <div className="section-head">
                <h2>明亮、干净、可被看见的护理环境。</h2>
                <p>洗护区、等候区和烘干区分开管理，减少宠物之间的互相影响。</p>
              </div>

              <div className="environment">
                <article className="environment-main">
                  <img
                    src="https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?auto=format&fit=crop&w=1300&q=85"
                    alt="宠物洗护门店明亮护理区"
                  />
                  <div className="environment-caption">
                    <h3>护理区</h3>
                    <p>开放但有边界的护理动线，方便主人了解服务过程，也方便护理师安抚宠物。</p>
                  </div>
                </article>
                <div className="environment-side">
                  <div className="mini-photo">
                    <img
                      src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=85"
                      alt="舒适的宠物等候区"
                    />
                    <span>舒适等候</span>
                  </div>
                  <div className="mini-photo">
                    <img
                      src="https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&w=900&q=85"
                      alt="宠物护理后放松休息"
                    />
                    <span>独立休息</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section section-alt">
            <div className="container">
              <div className="section-head">
                <h2>四步完成一次安心洗护。</h2>
                <p>流程清晰，节奏温和，让主人知道宠物正在经历什么。</p>
              </div>

              <div className="steps">
                {steps.map(([title, text], index) => (
                  <article className="step" key={title}>
                    <span className="step-number">{index + 1}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section" id="reviews">
            <div className="container">
              <div className="section-head">
                <h2>被主人记住的，是宠物放松下来的样子。</h2>
                <p>以下评价为示例内容，可替换为真实客户反馈。</p>
              </div>

              <div className="reviews-grid">
                {reviews.map(([title, text, reviewer, avatar]) => (
                  <article className="review-card" key={reviewer}>
                    <div className="stars" aria-label="五星评价">
                      ★★★★★
                    </div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <div className="reviewer">
                      <span className="avatar">{avatar}</span>
                      {reviewer}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section contact" id="contact">
            <div className="container contact-grid">
              <div>
                <p className="eyebrow">预约前可先咨询宠物状态</p>
                <h2>带它来暖爪，洗干净，也被温柔对待。</h2>
                <p>建议提前预约，护理师会根据宠物品种、体型、毛量和性格安排合适时段。</p>
                <div className="contact-actions">
                  <a className="btn btn-primary" href="tel:13800008888">
                    拨打 138-0000-8888
                  </a>
                  <button className="btn btn-secondary" type="button" onClick={showWechat}>
                    微信咨询
                  </button>
                </div>
              </div>
              <aside className="contact-card" aria-label="门店信息">
                <h3>暖爪宠物洗护</h3>
                <p>温暖专业的犬猫洗护门店</p>
                <div className="contact-line">
                  <strong>地址</strong>
                  <span>上海市静安区阳光路 88 号</span>
                </div>
                <div className="contact-line">
                  <strong>电话</strong>
                  <span>138-0000-8888</span>
                </div>
                <div className="contact-line">
                  <strong>营业</strong>
                  <span>10:00 - 20:00</span>
                </div>
                <div className="contact-line">
                  <strong>预约</strong>
                  <span>建议提前 1 天确认时段</span>
                </div>
                <div className="location-map" aria-label="门店地图定位">
                  <div className="map-roads" aria-hidden="true">
                    <span className="map-road map-road-main" />
                    <span className="map-road map-road-cross" />
                    <span className="map-road map-road-soft" />
                  </div>
                  <span className="map-pin" aria-hidden="true">
                    <LineIcon>
                      <path d="M12 21s7-5.1 7-11a7 7 0 0 0-14 0c0 5.9 7 11 7 11z" />
                      <circle cx="12" cy="10" r="2.4" />
                    </LineIcon>
                  </span>
                  <div className="map-label">
                    <strong>暖爪宠物洗护</strong>
                    <span>上海市静安区阳光路 88 号</span>
                  </div>
                  <a
                    className="map-link"
                    href="https://uri.amap.com/marker?name=%E6%9A%96%E7%88%AA%E5%AE%A0%E7%89%A9%E6%B4%97%E6%8A%A4&address=%E4%B8%8A%E6%B5%B7%E5%B8%82%E9%9D%99%E5%AE%89%E5%8C%BA%E9%98%B3%E5%85%89%E8%B7%AF88%E5%8F%B7"
                    target="_blank"
                    rel="noreferrer"
                  >
                    查看路线
                  </a>
                </div>
              </aside>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="container">© 2026 暖爪宠物洗护 · 示例单页，可替换为真实门店信息</div>
        </footer>
      </div>

      <div className="mobile-sticky" aria-label="移动端预约入口">
        <a className="btn btn-primary" href="tel:13800008888">
          电话预约
        </a>
        <button className="btn btn-secondary" type="button" onClick={showWechat}>
          微信咨询
        </button>
      </div>

      <div className={`toast ${toastVisible ? "is-visible" : ""}`} role="status" aria-live="polite">
        微信咨询示例：请添加 WeChat ID：WarmPaws888
      </div>
    </>
  );
}
