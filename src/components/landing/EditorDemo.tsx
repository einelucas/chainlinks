import Image from "next/image";
import ButtonBase from "@mui/material/ButtonBase";

const editorNav = [
  { icon: "◉", label: "Estilo", active: true },
  { icon: "↗", label: "Links" },
  { icon: "Aa", label: "Fontes" },
  { icon: "✦", label: "Efeitos" },
  { icon: "⚙", label: "Config." },
];

const previewLinks = [
  { icon: "▶", label: "Assista ao meu último vídeo", featured: true },
  { icon: "↗", label: "Meus links e recomendações" },
  { icon: "▤", label: "E-book gratuito: Comece aqui" },
  { icon: "♧", label: "Grupo exclusivo da comunidade" },
  { icon: "✉", label: "Entre em contato comigo" },
];

export default function EditorDemo() {
  return (
    <div className="editor-scene" id="demonstracao">
      <div className="editor-callout editor-callout-colors" aria-hidden="true">
        Cores
      </div>
      <div className="editor-callout editor-callout-fonts" aria-hidden="true">
        Fontes
      </div>
      <div className="editor-callout editor-callout-hover" aria-hidden="true">
        Hover
      </div>

      <div className="editor-window">
        <div className="editor-topbar">
          <div className="editor-title">
            <span className="editor-back" aria-hidden="true">
              ←
            </span>
            <strong>Editor visual</strong>
          </div>
          <div className="editor-devices" aria-hidden="true">
            <span>▣</span>
            <span>▯</span>
          </div>
          <div className="editor-publish-group">
            <span className="history-controls" aria-hidden="true">
              ↶&nbsp;&nbsp;↷
            </span>
            <ButtonBase className="publish-button" type="button">
              Publicar <span aria-hidden="true">⌄</span>
            </ButtonBase>
          </div>
        </div>

        <div className="editor-body">
          <nav
            className="editor-rail"
            aria-label="Ferramentas do editor demonstrativo"
          >
            {editorNav.map((item) => (
              <ButtonBase
                className={
                  item.active ? "editor-nav-item is-active" : "editor-nav-item"
                }
                type="button"
                key={item.label}
                aria-label={item.label}
              >
                <span aria-hidden="true">{item.icon}</span>
                <small>{item.label}</small>
              </ButtonBase>
            ))}
          </nav>

          <div className="editor-controls-panel">
            <fieldset className="control-card color-card">
              <legend>Cores</legend>
              <p>Fundo</p>
              <div className="swatch-row">
                <label className="swatch swatch-bg-1">
                  <input
                    aria-label="Fundo preto"
                    type="radio"
                    name="demo-background"
                    defaultChecked
                  />
                  <span>Preto</span>
                </label>
                <label className="swatch swatch-bg-2">
                  <input
                    aria-label="Fundo verde"
                    type="radio"
                    name="demo-background"
                  />
                  <span>Verde</span>
                </label>
                <label className="swatch swatch-bg-3">
                  <input
                    aria-label="Fundo claro"
                    type="radio"
                    name="demo-background"
                  />
                  <span>Claro</span>
                </label>
              </div>
              <p>Primária</p>
              <div className="swatch-row accent-swatches">
                <label className="swatch swatch-accent-1">
                  <input
                    aria-label="Cor esmeralda"
                    type="radio"
                    name="demo-accent"
                    defaultChecked
                  />
                  <span>Esmeralda</span>
                </label>
                <label className="swatch swatch-accent-2">
                  <input
                    aria-label="Cor menta"
                    type="radio"
                    name="demo-accent"
                  />
                  <span>Menta</span>
                </label>
                <label className="swatch swatch-accent-3">
                  <input
                    aria-label="Cor azul"
                    type="radio"
                    name="demo-accent"
                  />
                  <span>Azul</span>
                </label>
              </div>
            </fieldset>

            <fieldset className="control-card font-card">
              <legend>Fontes</legend>
              <label className="select-label">
                Título
                <select defaultValue="manrope" aria-label="Fonte do título">
                  <option value="manrope">Manrope ExtraBold</option>
                  <option value="serif">Instrument Serif</option>
                </select>
              </label>
              <label className="select-label">
                Texto
                <select defaultValue="manrope" aria-label="Fonte do texto">
                  <option value="manrope">Manrope Regular</option>
                  <option value="mono">Geist Mono</option>
                </select>
              </label>
            </fieldset>

            <fieldset className="control-card hover-card">
              <legend>Efeitos de hover</legend>
              <div className="effect-grid">
                <label>
                  <input
                    aria-label="Sem efeito"
                    type="radio"
                    name="demo-effect"
                  />
                  <span>
                    ∅<small>Nenhum</small>
                  </span>
                </label>
                <label>
                  <input
                    aria-label="Efeito de elevação"
                    type="radio"
                    name="demo-effect"
                  />
                  <span>
                    ▰<small>Elevação</small>
                  </span>
                </label>
                <label>
                  <input
                    aria-label="Efeito de borda"
                    type="radio"
                    name="demo-effect"
                    defaultChecked
                  />
                  <span>
                    ▭<small>Borda</small>
                  </span>
                </label>
              </div>
              <div className="duration-row">
                <span>Duração</span>
                <span className="duration-track" aria-hidden="true">
                  <i />
                </span>
                <strong>300ms</strong>
              </div>
            </fieldset>
          </div>

          <div className="preview-workspace">
            <article
              className="link-page-preview"
              aria-label="Prévia da página de Lucas Ferreira"
            >
              <div className="preview-profile">
                <div className="profile-avatar" aria-hidden="true">
                  LF
                  <span />
                </div>
                <h2>Lucas Ferreira</h2>
                <p>Criador de conteúdo</p>
                <div className="profile-socials" aria-label="Redes sociais">
                  <span>◎</span>
                  <span>↗</span>
                  <span>▶</span>
                  <span>✦</span>
                </div>
              </div>

              <div className="preview-links">
                {previewLinks.map((link) => (
                  <a
                    className={
                      link.featured
                        ? "preview-link is-featured"
                        : "preview-link"
                    }
                    href="#recursos"
                    key={link.label}
                  >
                    <span className="preview-link-icon" aria-hidden="true">
                      {link.icon}
                    </span>
                    <span>{link.label}</span>
                    <span aria-hidden="true">›</span>
                  </a>
                ))}
              </div>
              <p className="preview-signature">
                Feito com <strong>ChainLinks</strong>
              </p>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}

