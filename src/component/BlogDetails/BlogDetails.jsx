import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./BlogDetails.module.css";

export default function BlogDetails() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [sections, setSections] = useState([]);
  const [intro, setIntro] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("/data.json")
      .then((res) => {
        const posts = res.data.posts || [];
        const currentArticle = posts.find((post) => post.id === parseInt(id));
        setArticle(currentArticle);

        if (currentArticle?.content) {
          const parts = currentArticle.content.split(/##\s+/);
          setIntro(parts[0]);
          const parsedSections = parts.slice(1).map((part, index) => {
            const newlineIndex = part.indexOf("\n");
            const title =
              newlineIndex !== -1
                ? part.substring(0, newlineIndex).trim()
                : part.trim();
            const content =
              newlineIndex !== -1 ? part.substring(newlineIndex).trim() : "";
            return { id: `section-${index}`, title, content };
          });
          setSections(parsedSections);

          const related = posts
            .filter(
              (p) =>
                p.category === currentArticle.category &&
                p.id !== currentArticle.id,
            )
            .slice(0, 3);

          if (related.length < 3) {
            const remaining = posts
              .filter((p) => p.id !== currentArticle.id && !related.includes(p))
              .slice(0, 3 - related.length);
            setRelatedArticles([...related, ...remaining]);
          } else {
            setRelatedArticles(related);
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });

    window.scrollTo(0, 0);
  }, [id]);

  if (loading)
    return (
      <div
        className="text-white text-center py-5"
        style={{ backgroundColor: "#0a0a0a", minHeight: "100vh" }}
      >
        جاري التحميل...
      </div>
    );
  if (!article)
    return (
      <div
        className="text-white text-center py-5"
        style={{ backgroundColor: "#0a0a0a", minHeight: "100vh" }}
      >
        عذراً، المقال غير موجود.
      </div>
    );

  return (
    <div className={styles.blogDetailsWrapper}>
      <section className={styles.heroSection}>
        <img
          src={article.image}
          alt={article.title}
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroOverlaySide}></div>

        <nav className={styles.breadcrumbCustom}>
          <Link to="/">
            <i className="fa-solid fa-house"></i>
          </Link>
          <span className={styles.separator}>
            <i className="fa-solid fa-chevron-left"></i>
          </span>
          <Link to="/blog" className="fw-bold">المدونة</Link>
          <span className={styles.separator}>
            <i className="fa-solid fa-chevron-left"></i>
          </span>
          <span className={styles.current}>{article.category}</span>
        </nav>

        <div className={styles.heroContent}>
          <Container>
            <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
              <Link
                to={`/blog?category=${article.category}`}
                className={styles.categoryBadge}
              >
                {article.category}
              </Link>
              <div className={`${styles.infoInfo} d-flex align-items-center`}>
                <span>
                  <i className="fa-regular fa-calendar ms-1"></i>
                  {article.date}
                </span>
                <span>
                  <i className="fa-regular fa-clock ms-1"></i>
                  {article.readTime}
                </span>
              </div>
            </div>

            <h1 className={styles.heroTitle}>{article.title}</h1>

            <div
              className={`${styles.authorBoxHero} d-flex align-items-center`}
            >
              <img src={article.author.avatar} alt={article.author.name} />
              <div>
                <p className="mb-0 text-white fw-bold">{article.author.name}</p>
                <p className="mb-0 small text-white-50">
                  {article.author.role}
                </p>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section className={styles.contentSection}>
        <Container>
          <Row>
            <Col lg={8} className="order-2 order-lg-1">
              <div className={styles.excerptBox}>
                <p>"{article.excerpt}"</p>
              </div>

              <div className={styles.articleContent}>
                <p style={{ whiteSpace: "pre-line" }}>{intro}</p>
                {sections.map((sec) => (
                  <div key={sec.id} id={sec.id}>
                    <h2 className="d-flex align-items-center mt-5 mb-3 text-white fw-bold">
                      <span
                        className={`${styles.sectionIcon} d-flex align-items-center justify-content-center ms-3`}
                      >
                        <i className="fa-solid fa-camera"></i>
                      </span>
                      {sec.title}
                    </h2>
                    <p style={{ whiteSpace: "pre-line" }}>{sec.content}</p>
                  </div>
                ))}
              </div>

              <div className={styles.sidebarCard + " mt-5"}>
                <div
                  className={`${styles.sidebarHeader} d-flex align-items-center`}
                >
                  <div
                    className={`${styles.icon} d-flex align-items-center justify-content-center`}
                  >
                    <i className="fa-solid fa-tags"></i>
                  </div>
                  <h3>الوسوم</h3>
                </div>
                <div>
                  {article.tags?.map((tag, index) => (
                    <span key={index} className={styles.tag}>
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.sidebarCard}>
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                  <div
                    className={`${styles.sidebarHeader} d-flex align-items-center mb-0`}
                  >
                    <div
                      className={`${styles.icon} d-flex align-items-center justify-content-center`}
                    >
                      <i className="fa-solid fa-share-nodes"></i>
                    </div>
                    <h3 className="m-0 me-2">شارك المقال</h3>
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      className={`${styles.shareBtn} ${styles.twitter} d-flex align-items-center justify-content-center`}
                    >
                      <i className="fa-brands fa-x-twitter"></i>
                    </button>
                    <button
                      className={`${styles.shareBtn} ${styles.linkedin} d-flex align-items-center justify-content-center`}
                    >
                      <i className="fa-brands fa-linkedin-in"></i>
                    </button>
                    <button
                      className={`${styles.shareBtn} ${styles.whatsapp} d-flex align-items-center justify-content-center`}
                    >
                      <i className="fa-brands fa-whatsapp"></i>
                    </button>
                    <button
                      className={`${styles.shareBtn} ${styles.copy} d-flex align-items-center justify-content-center`}
                    >
                      <i className="fa-solid fa-link"></i>
                    </button>
                  </div>
                </div>
              </div>

              <div className={styles.authorBoxFull}>
                <div className="d-flex flex-column flex-sm-row align-items-center align-items-sm-start gap-4">
                  <img src={article.author.avatar} alt={article.author.name} />
                  <div className="text-center text-sm-end flex-grow-1">
                    <span
                      className="text-primary small fw-bold text-uppercase"
                      style={{ color: "#f97316" }}
                    >
                      كاتب المقال
                    </span>
                    <h4 className="mt-2">{article.author.name}</h4>
                    <p className="text-secondary small mb-2">
                      {article.author.role}
                    </p>
                    <p className="text-secondary small mb-0">
                      مصور محترف شغوف بمشاركة المعرفة والخبرات.
                    </p>
                  </div>
                </div>
              </div>
            </Col>

            <Col lg={4} className="order-1 order-lg-2 mb-4 mb-lg-0">
              <div
                className={`${styles.stickySidebarContainer} d-flex flex-column gap-3`}
              >
                {sections.length > 0 && (
                  <div className={styles.sidebarCard}>
                    <div
                      className={`${styles.sidebarHeader} d-flex align-items-center`}
                    >
                      <div
                        className={`${styles.icon} d-flex align-items-center justify-content-center`}
                      >
                        <i className="fa-solid fa-list-ul"></i>
                      </div>
                      <h3>محتويات المقال</h3>
                    </div>
                    <nav className="d-flex flex-column gap-2">
                      {sections.map((sec, idx) => (
                        <a
                          key={idx}
                          href={`#${sec.id}`}
                          className={`${styles.tocItem} d-flex align-items-center w-100 text-decoration-none`}
                        >
                          <span
                            className={`${styles.tocNumber} d-flex align-items-center justify-content-center`}
                          >
                            {idx + 1}
                          </span>
                          <span>{sec.title}</span>
                        </a>
                      ))}
                    </nav>
                  </div>
                )}

                <div className={styles.sidebarCard}>
                  <Row className="g-2">
                    <Col xs={6}>
                      <div
                        className={`${styles.statBox} d-flex flex-column align-items-center`}
                      >
                        <i className="fa-solid fa-clock"></i>
                        <span className={styles.statVal}>
                          {article.readTime}
                        </span>
                        <span className={styles.statLbl}>وقت القراءة</span>
                      </div>
                    </Col>
                    <Col xs={6}>
                      <div
                        className={`${styles.statBox} d-flex flex-column align-items-center`}
                      >
                        <i className="fa-solid fa-calendar-days"></i>
                        <span className={styles.statVal}>{article.date}</span>
                        <span className={styles.statLbl}>تاريخ النشر</span>
                      </div>
                    </Col>
                  </Row>
                </div>

                <div className={styles.subscribeCardAlt}>
                  <div className={styles.subIconBox}>
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <h3 className="fs-5 text-white mb-2 fw-bold">
                    لا تفوّت جديدنا
                  </h3>
                  <p className="text-secondary small mb-4">
                    اشترك للحصول على أحدث المقالات
                  </p>
                  <button className={styles.subActionBtn}>تصفح المزيد</button>
                </div>
              </div>
            </Col>
          </Row>

          <div className={styles.relatedSection}>
            <div
              className={`${styles.relatedHeader} d-flex align-items-center justify-content-between`}
            >
              <div className="d-flex align-items-center gap-3">
                <div
                  className={`${styles.icon} d-flex align-items-center justify-content-center`}
                >
                  <i className="fa-solid fa-images"></i>
                </div>
                <div>
                  <h2 className="text-white fw-bold m-0 fs-3">
                    مقالات قد تعجبك
                  </h2>
                  <p className="text-secondary m-0 small">
                    استكشف المزيد من المحتوى المميز
                  </p>
                </div>
              </div>
              <Link
                to="/blog"
                className={`${styles.viewAll} d-none d-sm-flex align-items-center text-decoration-none`}
              >
                عرض الكل <i className="fa-solid fa-arrow-left me-2"></i>
              </Link>
            </div>

            <Row className="g-4">
              {relatedArticles.map((relPost) => (
                <Col key={relPost.id} sm={6} lg={4}>
                  <Link
                    to={`/blog/${relPost.id}`}
                    className={styles.relatedCard}
                  >
                    <div className={styles.imageWrapper}>
                      <img
                        src={relPost.image}
                        alt={relPost.title}
                        className={styles.cardMainImg}
                      />
                      <div className={styles.imageOverlay}></div>
                      <span className={styles.category}>
                        {relPost.category}
                      </span>
                    </div>
                    <div className={styles.relatedContent}>
                      <h3 className={styles.relatedTitle}>{relPost.title}</h3>
                      <div className="d-flex align-items-center justify-content-between text-secondary small">
                        <span className="d-flex align-items-center gap-2">
                          <img
                            src={relPost.author.avatar}
                            alt=""
                            className={styles.relatedAuthorImg}
                          />
                          {relPost.author.name}
                        </span>
                        <span>{relPost.readTime}</span>
                      </div>
                    </div>
                  </Link>
                </Col>
              ))}
            </Row>
          </div>
        </Container>
      </section>
    </div>
  );
}
