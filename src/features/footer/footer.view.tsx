import styles from "./footer.module.css";

export type FooterColumn = {
  title: string;
  links: string[];
};

type FooterViewProps = {
  columns: FooterColumn[];
  year: number;
};

export function FooterView({ columns, year }: FooterViewProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.about}>
            <a href="#" className={styles.logo}>
              AI SHOP
            </a>
            <p className={styles.text}>
              We have products that suit your needs and which you&apos;re proud
              to use. With an AI assistant to help you choose.
            </p>
          </div>

          <nav className={styles.columns} aria-label="Footer">
            {columns.map((column) => (
              <div key={column.title} className={styles.column}>
                <h2 className={styles.columnTitle}>{column.title}</h2>
                <ul className={styles.links}>
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#" className={styles.link}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className={styles.copyright}>
          AI Shop © {year}, All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
