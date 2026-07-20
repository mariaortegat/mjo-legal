/* @ds-bundle: {"format":3,"namespace":"MJOLegalDesignSystem_4bcfa9","components":[{"name":"Avatar","sourcePath":"components/badges/Avatar.jsx"},{"name":"Badge","sourcePath":"components/badges/Badge.jsx"},{"name":"Tag","sourcePath":"components/badges/Tag.jsx"},{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"TestimonialCard","sourcePath":"components/feedback/TestimonialCard.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"ServiceCard","sourcePath":"components/surfaces/ServiceCard.jsx"},{"name":"StatBlock","sourcePath":"components/surfaces/StatBlock.jsx"},{"name":"StepCard","sourcePath":"components/surfaces/StepCard.jsx"},{"name":"Eyebrow","sourcePath":"components/typography/Eyebrow.jsx"},{"name":"Highlight","sourcePath":"components/typography/Highlight.jsx"},{"name":"SectionHeading","sourcePath":"components/typography/SectionHeading.jsx"}],"sourceHashes":{"components/badges/Avatar.jsx":"41b8af96bd0b","components/badges/Badge.jsx":"a362556be010","components/badges/Tag.jsx":"dbb617f7b279","components/buttons/Button.jsx":"f41d7e4a0012","components/feedback/TestimonialCard.jsx":"21eb5467ee13","components/forms/Input.jsx":"96a2e1976ae4","components/forms/Textarea.jsx":"d72376e4850d","components/surfaces/Card.jsx":"e766e5b12a49","components/surfaces/ServiceCard.jsx":"cf6d715e8cac","components/surfaces/StatBlock.jsx":"f0e804d83269","components/surfaces/StepCard.jsx":"9c1a2250aa11","components/typography/Eyebrow.jsx":"d35199978ae7","components/typography/Highlight.jsx":"b3b2d1e41ff2","components/typography/SectionHeading.jsx":"996fd4e9dcf8","ui_kits/marketing/app.jsx":"1f48acb6bb11","ui_kits/marketing/parts-a.jsx":"1c2026c54828","ui_kits/marketing/parts-b.jsx":"70ee8d5c052e","ui_kits/marketing/parts-c.jsx":"082bf21ff88c"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MJOLegalDesignSystem_4bcfa9 = window.MJOLegalDesignSystem_4bcfa9 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/badges/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const sizes = {
  sm: 34,
  md: 46,
  lg: 64
};

/**
 * Round avatar — initials on warm tones, or an image.
 */
function Avatar({
  name = '',
  src,
  size = 'md',
  tone = 'wine',
  style = {},
  ...rest
}) {
  const px = sizes[size] || sizes.md;
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const palette = {
    wine: {
      bg: 'var(--mjo-wine)',
      fg: 'var(--warm-50)'
    },
    tan: {
      bg: 'var(--mjo-tan)',
      fg: 'var(--mjo-wine-deep)'
    },
    cream: {
      bg: 'var(--warm-150)',
      fg: 'var(--mjo-wine-deep)'
    }
  }[tone] || {
    bg: 'var(--mjo-wine)',
    fg: 'var(--warm-50)'
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: px,
      height: px,
      borderRadius: '50%',
      overflow: 'hidden',
      flexShrink: 0,
      background: palette.bg,
      color: palette.fg,
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: px * 0.4,
      letterSpacing: '0.02em',
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : initials || '·');
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/badges/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/badges/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const tones = {
  wine: {
    bg: 'var(--info-bg)',
    fg: 'var(--mjo-wine-deep)'
  },
  tan: {
    bg: 'var(--warm-150)',
    fg: 'var(--mjo-tan-deep)'
  },
  neutral: {
    bg: 'var(--warm-150)',
    fg: 'var(--text-muted)'
  },
  success: {
    bg: 'var(--ok-bg)',
    fg: 'var(--ok)'
  },
  warning: {
    bg: 'var(--warn-bg)',
    fg: 'var(--warn)'
  },
  danger: {
    bg: 'var(--danger-bg)',
    fg: 'var(--danger)'
  },
  solid: {
    bg: 'var(--mjo-wine)',
    fg: 'var(--warm-50)'
  }
};

/**
 * Small status / category pill.
 */
function Badge({
  children,
  tone = 'wine',
  dot = false,
  style = {},
  ...rest
}) {
  const t = tones[tone] || tones.wine;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '4px 12px',
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      fontWeight: 500,
      letterSpacing: '0.04em',
      lineHeight: 1.4,
      borderRadius: 'var(--radius-pill)',
      background: t.bg,
      color: t.fg,
      ...style
    }
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      background: 'currentColor',
      opacity: 0.8
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/badges/Badge.jsx", error: String((e && e.message) || e) }); }

// components/badges/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Outlined keyword/category tag — for service areas, filters, metadata.
 */
function Tag({
  children,
  active = false,
  icon,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("span", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '7px',
      padding: '7px 15px',
      fontFamily: 'var(--font-sans)',
      fontSize: '13px',
      fontWeight: 400,
      letterSpacing: '0.02em',
      lineHeight: 1.2,
      borderRadius: 'var(--radius-pill)',
      cursor: rest.onClick ? 'pointer' : 'default',
      transition: 'all var(--dur) var(--ease-out)',
      border: '1px solid',
      borderColor: active ? 'var(--mjo-wine)' : 'var(--border-strong)',
      background: active ? 'var(--mjo-wine)' : hover ? 'var(--warm-100)' : 'transparent',
      color: active ? 'var(--warm-50)' : 'var(--text-body)',
      ...style
    }
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      fontSize: '1.05em',
      opacity: 0.85
    }
  }, icon) : null, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/badges/Tag.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const sizes = {
  sm: {
    padding: '8px 16px',
    fontSize: '13px',
    minHeight: '36px'
  },
  md: {
    padding: '12px 24px',
    fontSize: '15px',
    minHeight: '46px'
  },
  lg: {
    padding: '16px 34px',
    fontSize: '16px',
    minHeight: '56px'
  }
};
const variants = {
  primary: {
    background: 'var(--mjo-espresso)',
    color: 'var(--warm-50)',
    border: '1.5px solid var(--mjo-espresso)',
    boxShadow: 'var(--shadow-md)'
  },
  wine: {
    background: 'var(--mjo-wine)',
    color: 'var(--warm-50)',
    border: '1.5px solid var(--mjo-wine)',
    boxShadow: 'var(--shadow-wine)'
  },
  secondary: {
    background: 'transparent',
    color: 'var(--mjo-wine-deep)',
    border: '1.5px solid var(--border-strong)',
    boxShadow: 'none'
  },
  tan: {
    background: 'var(--mjo-tan)',
    color: 'var(--mjo-wine-deep)',
    border: '1.5px solid var(--mjo-tan)',
    boxShadow: 'var(--shadow-sm)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--mjo-wine-deep)',
    border: '1.5px solid transparent',
    boxShadow: 'none'
  }
};

/**
 * MJO Legal primary button. Warm, calm, editorial.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  disabled = false,
  fullWidth = false,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;
  const hoverStyle = !disabled && hover ? hoverFor(variant) : null;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      width: fullWidth ? '100%' : 'auto',
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      letterSpacing: '0.02em',
      lineHeight: 1,
      borderRadius: 'var(--radius-pill)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1,
      transition: 'all var(--dur) var(--ease-out)',
      ...s,
      ...v,
      ...(hoverStyle || {}),
      ...style
    }
  }, rest), iconLeft ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      fontSize: '1.15em'
    }
  }, iconLeft) : null, children, iconRight ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      fontSize: '1.15em'
    }
  }, iconRight) : null);
}
function hoverFor(variant) {
  switch (variant) {
    case 'primary':
      return {
        background: 'var(--warm-800)',
        borderColor: 'var(--warm-800)',
        transform: 'translateY(-1px)'
      };
    case 'wine':
      return {
        background: 'var(--mjo-wine-deep)',
        borderColor: 'var(--mjo-wine-deep)',
        transform: 'translateY(-1px)'
      };
    case 'secondary':
      return {
        borderColor: 'var(--mjo-wine)',
        color: 'var(--mjo-wine)'
      };
    case 'tan':
      return {
        background: 'var(--mjo-tan-deep)',
        borderColor: 'var(--mjo-tan-deep)',
        transform: 'translateY(-1px)'
      };
    case 'ghost':
      return {
        background: 'var(--warm-100)'
      };
    default:
      return null;
  }
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/feedback/TestimonialCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Testimonial / quote card with optional rating and attribution.
 */
function TestimonialCard({
  quote,
  name,
  role,
  src,
  rating = 0,
  variant = 'cream',
  style = {},
  ...rest
}) {
  const onWine = variant === 'wine';
  const bg = onWine ? 'var(--mjo-wine)' : variant === 'white' ? 'var(--white)' : 'var(--warm-100)';
  const quoteColor = onWine ? 'var(--text-on-ink)' : 'var(--text-strong)';
  const metaColor = onWine ? 'var(--text-on-ink-muted)' : 'var(--text-muted)';
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      background: bg,
      border: onWine ? 'none' : '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-6)',
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      flexDirection: 'column',
      gap: '18px',
      ...style
    }
  }, rest), rating > 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '3px',
      color: 'var(--mjo-tan)'
    },
    "aria-label": `${rating} de 5`
  }, Array.from({
    length: 5
  }).map((_, i) => /*#__PURE__*/React.createElement("i", {
    key: i,
    className: i < rating ? 'ph-fill ph-star' : 'ph ph-star',
    style: {
      fontSize: 16,
      opacity: i < rating ? 1 : 0.4
    }
  }))) : null, /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontSize: '21px',
      fontStyle: 'italic',
      fontWeight: 500,
      lineHeight: 1.4,
      color: quoteColor
    }
  }, "\u201C", quote, "\u201D"), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginTop: 'auto'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    name: name,
    src: src,
    size: "sm",
    tone: onWine ? 'tan' : 'cream'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '14px',
      fontWeight: 600,
      color: onWine ? 'var(--warm-50)' : 'var(--text-strong)'
    }
  }, name), role ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      color: metaColor,
      letterSpacing: '0.02em'
    }
  }, role) : null)));
}
Object.assign(__ds_scope, { TestimonialCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/TestimonialCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Text input with floating label-style eyebrow and warm focus ring.
 */
function Input({
  label,
  hint,
  error,
  iconLeft,
  type = 'text',
  id,
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || (label ? `in-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const borderColor = error ? 'var(--danger)' : focus ? 'var(--mjo-espresso)' : 'var(--border-strong)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '7px',
      ...style
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      fontWeight: 500,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      background: 'var(--white)',
      border: `1.5px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      padding: '0 16px',
      transition: 'border-color var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out)',
      boxShadow: focus ? `0 0 0 4px var(--ring)` : 'none'
    }
  }, iconLeft ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      color: 'var(--text-faint)',
      fontSize: '18px'
    }
  }, iconLeft) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: '15px',
      color: 'var(--text-body)',
      padding: '13px 0',
      minWidth: 0
    }
  }, rest))), error ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      color: 'var(--danger)'
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      color: 'var(--text-faint)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Multi-line text area, matching the Input styling.
 */
function Textarea({
  label,
  hint,
  rows = 4,
  id,
  style = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || (label ? `ta-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '7px',
      ...style
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      fontWeight: 500,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("textarea", _extends({
    id: inputId,
    rows: rows,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '15px',
      color: 'var(--text-body)',
      background: 'var(--white)',
      border: `1.5px solid ${focus ? 'var(--mjo-espresso)' : 'var(--border-strong)'}`,
      borderRadius: 'var(--radius-md)',
      padding: '13px 16px',
      outline: 'none',
      resize: 'vertical',
      lineHeight: 1.6,
      transition: 'border-color var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out)',
      boxShadow: focus ? `0 0 0 4px var(--ring)` : 'none'
    }
  }, rest)), hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      color: 'var(--text-faint)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const variants = {
  cream: {
    background: 'var(--warm-100)',
    border: '1px solid var(--border)',
    color: 'var(--text-body)'
  },
  white: {
    background: 'var(--white)',
    border: '1px solid var(--border)',
    color: 'var(--text-body)'
  },
  wine: {
    background: 'var(--mjo-wine)',
    border: '1px solid var(--mjo-wine)',
    color: 'var(--text-on-ink)'
  },
  outline: {
    background: 'transparent',
    border: '1.5px solid var(--border-strong)',
    color: 'var(--text-body)'
  }
};

/**
 * Base surface container — the building block for all card patterns.
 */
function Card({
  children,
  variant = 'white',
  hover = false,
  padded = true,
  style = {},
  ...rest
}) {
  const [isHover, setHover] = React.useState(false);
  const v = variants[variant] || variants.white;
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      borderRadius: 'var(--radius-lg)',
      padding: padded ? 'var(--space-6)' : 0,
      boxShadow: hover && isHover ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
      transform: hover && isHover ? 'translateY(-3px)' : 'none',
      transition: 'box-shadow var(--dur) var(--ease-out), transform var(--dur) var(--ease-out)',
      ...v,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/ServiceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Service / offering card with an icon, title and description.
 * Hover lifts gently. The core marketing building block.
 */
function ServiceCard({
  icon,
  title,
  children,
  footer,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: 'var(--white)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-6)',
      boxShadow: hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      transform: hover ? 'translateY(-3px)' : 'none',
      transition: 'box-shadow var(--dur) var(--ease-out), transform var(--dur) var(--ease-out)',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      ...style
    }
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 52,
      height: 52,
      borderRadius: 'var(--radius-md)',
      background: 'var(--warm-100)',
      color: 'var(--mjo-espresso)',
      fontSize: 26
    }
  }, icon) : null, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '26px',
      fontWeight: 600,
      lineHeight: 1.1,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '15px',
      lineHeight: 1.65,
      color: 'var(--text-muted)',
      margin: 0,
      flex: 1
    }
  }, children), footer ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '4px'
    }
  }, footer) : null);
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Big metric / proof stat — number in display serif, label below.
 */
function StatBlock({
  value,
  label,
  align = 'left',
  onDark = false,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(40px, 5vw, 60px)',
      fontWeight: 600,
      lineHeight: 1,
      letterSpacing: '-0.02em',
      color: onDark ? 'var(--mjo-tan)' : 'var(--mjo-espresso)'
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '13px',
      fontWeight: 500,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: onDark ? 'var(--text-on-ink-muted)' : 'var(--text-muted)'
    }
  }, label));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/StepCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Numbered step card — "Paso 1 · Recibe la secuencia". For
 * how-it-works / process sections.
 */
function StepCard({
  step,
  title,
  children,
  tone = 'wine',
  style = {},
  ...rest
}) {
  const tones = {
    wine: {
      bg: 'var(--info-bg)',
      fg: 'var(--mjo-wine-deep)'
    },
    tan: {
      bg: 'var(--warm-150)',
      fg: 'var(--mjo-tan-deep)'
    },
    sage: {
      bg: 'var(--ok-bg)',
      fg: 'var(--ok)'
    }
  }[tone] || {
    bg: 'var(--info-bg)',
    fg: 'var(--mjo-wine-deep)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--white)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-6)',
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'flex-start',
      display: 'inline-flex',
      alignItems: 'center',
      padding: '5px 14px',
      borderRadius: 'var(--radius-pill)',
      background: tones.bg,
      color: tones.fg,
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      fontWeight: 600,
      letterSpacing: '0.08em',
      textTransform: 'uppercase'
    }
  }, step), /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: '24px',
      fontWeight: 600,
      lineHeight: 1.1,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '15px',
      lineHeight: 1.6,
      color: 'var(--text-muted)',
      margin: 0
    }
  }, children));
}
Object.assign(__ds_scope, { StepCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/StepCard.jsx", error: String((e && e.message) || e) }); }

// components/typography/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Uppercase, wide-tracked eyebrow label — the brand's section signal.
 */
function Eyebrow({
  children,
  tone = 'tan',
  as = 'div',
  style = {},
  ...rest
}) {
  const color = {
    tan: 'var(--accent-text)',
    wine: 'var(--mjo-wine)',
    muted: 'var(--text-muted)',
    onDark: 'var(--mjo-tan)'
  }[tone] || 'var(--accent-text)';
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '13px',
      fontWeight: 500,
      letterSpacing: '0.24em',
      textTransform: 'uppercase',
      color,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/typography/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/typography/Highlight.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const tones = {
  tan: {
    background: 'linear-gradient(transparent 58%, var(--mjo-tan) 58%)',
    color: 'inherit'
  },
  blush: {
    background: 'linear-gradient(transparent 58%, var(--mjo-blush) 58%)',
    color: 'inherit'
  },
  wine: {
    background: 'var(--mjo-wine)',
    color: 'var(--warm-50)',
    padding: '0.05em 0.28em',
    borderRadius: 'var(--radius-xs)'
  }
};

/**
 * Hand-drawn marker highlight on a run of text — used to emphasise the
 * key words in a headline (the brand's warm take on the highlighter motif).
 */
function Highlight({
  children,
  tone = 'tan',
  style = {},
  ...rest
}) {
  const t = tones[tone] || tones.tan;
  return /*#__PURE__*/React.createElement("mark", _extends({
    style: {
      background: t.background,
      color: t.color,
      padding: t.padding || '0 0.04em',
      borderRadius: t.borderRadius || 0,
      WebkitBoxDecorationBreak: 'clone',
      boxDecorationBreak: 'clone',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Highlight });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/typography/Highlight.jsx", error: String((e && e.message) || e) }); }

// components/typography/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Section heading block — eyebrow + display-serif title + optional lead.
 */
function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'left',
  onDark = false,
  maxWidth = 640,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      textAlign: align,
      alignItems: align === 'center' ? 'center' : 'flex-start',
      maxWidth,
      ...style
    }
  }, rest), eyebrow ? /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    tone: onDark ? 'onDark' : 'tan'
  }, eyebrow) : null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(32px, 4.2vw, 50px)',
      fontWeight: 500,
      lineHeight: 1.08,
      letterSpacing: '-0.01em',
      color: onDark ? 'var(--warm-50)' : 'var(--text-strong)',
      margin: 0
    }
  }, title), lead ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '18px',
      lineHeight: 1.6,
      color: onDark ? 'var(--text-on-ink-muted)' : 'var(--text-muted)',
      margin: '4px 0 0'
    }
  }, lead) : null);
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/typography/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/app.jsx
try { (() => {
/* MJO Legal — marketing site · app assembly */
function App() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Nav, null), /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(ProofBar, null), /*#__PURE__*/React.createElement(PainPoints, null), /*#__PURE__*/React.createElement(Services, null), /*#__PURE__*/React.createElement(Process, null), /*#__PURE__*/React.createElement(Testimonials, null), /*#__PURE__*/React.createElement(About, null), /*#__PURE__*/React.createElement(Contact, null), /*#__PURE__*/React.createElement(FAQ, null)), /*#__PURE__*/React.createElement(Footer, null));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/parts-a.jsx
try { (() => {
/* MJO Legal — marketing site · top sections (Nav, Hero, Proof, Pain) */
const {
  Button,
  Badge,
  Eyebrow,
  Highlight,
  StatBlock,
  Avatar
} = window.MJOLegalDesignSystem_4bcfa9;
const wrap = {
  width: '100%',
  maxWidth: 'var(--container)',
  margin: '0 auto',
  padding: '0 32px'
};
function Logo({
  variant = 'twotone',
  height = 38
}) {
  return /*#__PURE__*/React.createElement("img", {
    src: `../../assets/logo-wordmark-${variant}.svg`,
    alt: "MJO Legal",
    style: {
      height,
      width: 'auto',
      display: 'block'
    }
  });
}
function Photo({
  label,
  ratio = '3 / 4',
  tone = 'cream',
  icon = 'ph-image',
  style = {}
}) {
  const bg = tone === 'wine' ? 'var(--mjo-wine)' : tone === 'tan' ? 'var(--mjo-tan)' : 'var(--warm-150)';
  const fg = tone === 'cream' ? 'var(--warm-500)' : 'rgba(255,255,255,0.75)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: ratio,
      background: bg,
      borderRadius: 'var(--radius-lg)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      color: fg,
      overflow: 'hidden',
      position: 'relative',
      ...style
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `ph ${icon}`,
    style: {
      fontSize: 40
    }
  }), label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      letterSpacing: '0.12em',
      textTransform: 'uppercase'
    }
  }, label) : null);
}
function Nav() {
  const [open, setOpen] = React.useState(false);
  const links = ['Servicios', 'Cómo trabajo', 'Testimonios', 'Sobre mí'];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(251,248,244,0.82)',
      backdropFilter: 'saturate(180%) blur(12px)',
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      ...wrap,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 76
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    height: 34
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 34
    }
  }, /*#__PURE__*/React.createElement("ul", {
    style: {
      display: 'flex',
      gap: 30,
      listStyle: 'none',
      margin: 0,
      padding: 0
    }
  }, links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      color: 'var(--text-body)',
      fontWeight: 400
    }
  }, l)))), /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "Agenda tu consulta"))));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--bg-page)',
      paddingTop: 72,
      paddingBottom: 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      display: 'grid',
      gridTemplateColumns: '1.15fr 0.85fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 26
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "muted"
  }, "Propiedad Intelectual \xB7 Creaci\xF3n de Empresas"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(44px, 5.4vw, 72px)',
      fontWeight: 500,
      lineHeight: 1.02,
      letterSpacing: '-0.015em',
      color: 'var(--text-strong)',
      margin: 0
    }
  }, "Protege lo que ", /*#__PURE__*/React.createElement(Highlight, {
    tone: "tan"
  }, "creas"), " y construye tu empresa sin miedo a ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontStyle: 'italic',
      color: 'var(--mjo-tan-deep)'
    }
  }, "lo legal")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 19,
      lineHeight: 1.6,
      color: 'var(--text-muted)',
      margin: 0,
      maxWidth: 520
    }
  }, "Soy Mar\xEDa Jos\xE9. Acompa\xF1o a creadores y emprendedores a registrar sus marcas y montar negocios s\xF3lidos \u2014 con lenguaje natural, cercano y cero tecnicismos innecesarios."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    iconRight: /*#__PURE__*/React.createElement("i", {
      className: "ph ph-arrow-right"
    })
  }, "Agenda tu consulta"), /*#__PURE__*/React.createElement(Button, {
    size: "lg",
    variant: "secondary"
  }, "Ver servicios")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex'
    }
  }, ['Valentina Ríos', 'Diego Soto', 'Camila Vega'].map((n, i) => /*#__PURE__*/React.createElement("span", {
    key: n,
    style: {
      marginLeft: i ? -12 : 0,
      border: '2px solid var(--bg-page)',
      borderRadius: '50%',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: n,
    size: "sm",
    tone: ['wine', 'tan', 'cream'][i]
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 2,
      color: 'var(--mjo-tan-deep)'
    }
  }, Array.from({
    length: 5
  }).map((_, i) => /*#__PURE__*/React.createElement("i", {
    key: i,
    className: "ph-fill ph-star",
    style: {
      fontSize: 14
    }
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      color: 'var(--text-muted)'
    }
  }, "+200 marcas y empresas acompa\xF1adas")))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Photo, {
    label: "Tu retrato",
    ratio: "4 / 5",
    tone: "cream",
    icon: "ph-user-focus"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: -22,
      left: -22,
      background: 'var(--white)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-md)',
      padding: '16px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      width: 42,
      height: 42,
      borderRadius: '50%',
      background: 'var(--warm-100)',
      color: 'var(--mjo-espresso)',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 22
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-seal-check"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 20,
      color: 'var(--text-strong)',
      lineHeight: 1
    }
  }, "98%"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      color: 'var(--text-muted)'
    }
  }, "marcas aprobadas"))))));
}
function ProofBar() {
  const items = [['+200', 'Marcas registradas'], ['98%', 'Tasa de aprobación'], ['+80', 'Empresas constituidas'], ['15 días', 'Respuesta promedio']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--warm-100)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      padding: '40px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      display: 'flex',
      justifyContent: 'space-between',
      gap: 24,
      flexWrap: 'wrap'
    }
  }, items.map(([v, l]) => /*#__PURE__*/React.createElement(StatBlock, {
    key: l,
    value: v,
    label: l
  }))));
}
function PainPoints() {
  const pains = ['Tienes una marca o producto, pero te da miedo que alguien lo copie.', 'Quieres montar tu empresa y te frena el papeleo y el lenguaje legal.', 'Pediste asesoría antes y saliste con más dudas que respuestas.', 'Sabes que necesitas “lo legal”, pero nadie te lo explica claro.'];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '88px 0',
      background: 'var(--bg-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--warm-900)',
      borderRadius: 'var(--radius-xl)',
      padding: 'clamp(36px, 5vw, 64px)',
      color: 'var(--warm-50)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 640,
      margin: '0 auto',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "onDark"
  }, "\xBFTe suena esto?"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(30px, 3.8vw, 46px)',
      fontWeight: 500,
      lineHeight: 1.1,
      color: 'var(--warm-50)',
      margin: 0
    }
  }, "Lo legal no deber\xEDa sentirse como un ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontStyle: 'italic',
      color: 'var(--mjo-tan)'
    }
  }, "muro"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '18px 40px',
      marginTop: 40,
      maxWidth: 860,
      marginLeft: 'auto',
      marginRight: 'auto'
    }
  }, pains.map(p => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-x-circle",
    style: {
      fontSize: 22,
      color: 'var(--mjo-tan)',
      flexShrink: 0,
      marginTop: 2
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 16.5,
      lineHeight: 1.5,
      color: 'var(--text-on-ink-muted)',
      margin: 0
    }
  }, p)))), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: 'center',
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontSize: 22,
      color: 'var(--warm-50)',
      margin: '40px auto 0',
      maxWidth: 560
    }
  }, "La buena noticia: con el acompa\xF1amiento correcto, todo esto se vuelve simple."))));
}
Object.assign(window, {
  MJO_wrap: wrap,
  MJO_Logo: Logo,
  MJO_Photo: Photo,
  Nav,
  Hero,
  ProofBar,
  PainPoints
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/parts-a.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/parts-b.jsx
try { (() => {
/* MJO Legal — marketing site · middle sections (Services, Process, Testimonials) */
const {
  Button: B2,
  Eyebrow: Eb2,
  Highlight: Hl2,
  ServiceCard,
  StepCard,
  TestimonialCard,
  Tag
} = window.MJOLegalDesignSystem_4bcfa9;
const wrapB = window.MJO_wrap;
function Services() {
  const main = [{
    icon: 'ph-trademark-registered',
    title: 'Propiedad Intelectual',
    body: 'Registro de marca, derechos de autor y protección de tu identidad. Aseguro el nombre, logo y esencia de tu proyecto ante la autoridad — para que crees con tranquilidad.',
    tags: ['Registro de marca', 'Derechos de autor', 'Renovaciones']
  }, {
    icon: 'ph-buildings',
    title: 'Creación de Empresas',
    body: 'Constitución de tu empresa de principio a fin: estructura, estatutos y trámites. Montamos la base legal de tu negocio sin que tengas que descifrar un solo formulario.',
    tags: ['Constitución', 'Estatutos', 'Estructura societaria']
  }];
  const extra = [{
    icon: 'ph-scroll',
    title: 'Contratos a tu medida',
    body: 'Acuerdos claros con socios, clientes y colaboradores.'
  }, {
    icon: 'ph-chats-circle',
    title: 'Asesoría cercana',
    body: 'Resuelve tus dudas legales en lenguaje humano, sin letra chica.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "servicios",
    style: {
      padding: '96px 0',
      background: 'var(--warm-100)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrapB
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: 14,
      maxWidth: 620,
      margin: '0 auto 52px'
    }
  }, /*#__PURE__*/React.createElement(Eb2, {
    tone: "tan"
  }, "En qu\xE9 te acompa\xF1o"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(34px, 4.4vw, 52px)',
      fontWeight: 500,
      lineHeight: 1.06,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, "Dos formas de ", /*#__PURE__*/React.createElement(Hl2, {
    tone: "tan"
  }, "protegerte"), " y crecer"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 18,
      lineHeight: 1.6,
      color: 'var(--text-muted)',
      margin: 0
    }
  }, "Pensado para creadores, marcas y emprendedores que quieren hacer las cosas bien desde el d\xEDa uno.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 24
    }
  }, main.map(s => /*#__PURE__*/React.createElement(ServiceCard, {
    key: s.title,
    icon: /*#__PURE__*/React.createElement("i", {
      className: `ph ${s.icon}`
    }),
    title: s.title,
    footer: /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
        marginTop: 6
      }
    }, s.tags.map(t => /*#__PURE__*/React.createElement(Tag, {
      key: t
    }, t)))
  }, s.body))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 24,
      marginTop: 24
    }
  }, extra.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.title,
    style: {
      display: 'flex',
      gap: 18,
      alignItems: 'flex-start',
      background: 'var(--white)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: 26
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      width: 48,
      height: 48,
      borderRadius: 'var(--radius-md)',
      background: 'var(--warm-100)',
      color: 'var(--mjo-wine)',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 24,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `ph ${s.icon}`
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 22,
      fontWeight: 600,
      color: 'var(--text-strong)',
      margin: '2px 0 6px'
    }
  }, s.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      lineHeight: 1.55,
      color: 'var(--text-muted)',
      margin: 0
    }
  }, s.body)))))));
}
function Process() {
  const steps = [{
    step: 'Paso 1',
    tone: 'wine',
    title: 'Conversamos',
    body: 'Me cuentas tu idea o proyecto en lenguaje natural. Yo escucho y traduzco lo legal a algo claro.'
  }, {
    step: 'Paso 2',
    tone: 'tan',
    title: 'Diseñamos tu ruta',
    body: 'Te propongo el camino exacto — qué registrar, qué constituir y en qué orden, sin pasos de más.'
  }, {
    step: 'Paso 3',
    tone: 'sage',
    title: 'Yo me encargo',
    body: 'Hago los trámites por ti y te mantengo al tanto. Tú sigues creando; lo legal queda en buenas manos.'
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "proceso",
    style: {
      padding: '96px 0',
      background: 'var(--bg-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrapB
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '0.9fr 1.1fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Eb2, {
    tone: "wine"
  }, "C\xF3mo trabajo"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(34px, 4.4vw, 52px)',
      fontWeight: 500,
      lineHeight: 1.06,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, "Tu tranquilidad legal en ", /*#__PURE__*/React.createElement(Hl2, {
    tone: "blush"
  }, "3 pasos")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 18,
      lineHeight: 1.6,
      color: 'var(--text-muted)',
      margin: 0
    }
  }, "Nada de formularios imposibles ni reuniones llenas de tecnicismos. Un proceso humano, hecho a tu ritmo."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(B2, {
    iconRight: /*#__PURE__*/React.createElement("i", {
      className: "ph ph-arrow-right"
    })
  }, "Empecemos hoy"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, steps.map(s => /*#__PURE__*/React.createElement(StepCard, {
    key: s.step,
    step: s.step,
    tone: s.tone,
    title: s.title
  }, s.body))))));
}
function Testimonials() {
  const t = [{
    rating: 5,
    quote: 'Registré mi marca sin entender nada de leyes. María lo hizo simple, cercano y rápido.',
    name: 'Valentina Ríos',
    role: 'Fundadora · Estudio Ola',
    tone: 'cream'
  }, {
    rating: 5,
    quote: 'Monté mi empresa en semanas. Por fin alguien que me habla claro y no me marea con tecnicismos.',
    name: 'Diego Soto',
    role: 'CEO · Cabida',
    tone: 'wine'
  }, {
    rating: 5,
    quote: 'Sentí que entendía mi proyecto creativo de verdad. Protegió mi trabajo como si fuera suyo.',
    name: 'Camila Vega',
    role: 'Ilustradora',
    tone: 'cream'
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "testimonios",
    style: {
      padding: '96px 0',
      background: 'var(--warm-100)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrapB
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      gap: 14,
      maxWidth: 600,
      margin: '0 auto 52px'
    }
  }, /*#__PURE__*/React.createElement(Eb2, {
    tone: "tan"
  }, "Personas reales, resultados reales"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(34px, 4.4vw, 52px)',
      fontWeight: 500,
      lineHeight: 1.06,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, "Lo que dicen quienes ya dieron el ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontStyle: 'italic',
      color: 'var(--mjo-tan-deep)'
    }
  }, "paso"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 24,
      alignItems: 'start'
    }
  }, t.map(x => /*#__PURE__*/React.createElement(TestimonialCard, {
    key: x.name,
    variant: x.tone,
    rating: x.rating,
    quote: x.quote,
    name: x.name,
    role: x.role
  })))));
}
Object.assign(window, {
  Services,
  Process,
  Testimonials
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/parts-b.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/parts-c.jsx
try { (() => {
/* MJO Legal — marketing site · closing sections (About, Contact, FAQ, Footer) */
const {
  Button: B3,
  Eyebrow: Eb3,
  Highlight: Hl3,
  Input,
  Textarea,
  Badge: Bd3
} = window.MJOLegalDesignSystem_4bcfa9;
const wrapC = window.MJO_wrap;
const Photo3 = window.MJO_Photo;
const Logo3 = window.MJO_Logo;
function About() {
  const points = [['ph-hand-heart', 'Trato cercano', 'Te hablo como persona, no como expediente.'], ['ph-translate', 'Cero tecnicismos', 'Traduzco lo legal a un idioma que entiendes.'], ['ph-sparkle', 'Mirada fresca', 'Me inspiro en otras industrias para hacerlo distinto.']];
  return /*#__PURE__*/React.createElement("section", {
    id: "sobre-mi",
    style: {
      padding: '96px 0',
      background: 'var(--bg-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrapC,
      display: 'grid',
      gridTemplateColumns: '0.85fr 1.15fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Photo3, {
    label: "Tu retrato",
    ratio: "4 / 5",
    tone: "tan",
    icon: "ph-user-focus"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -18,
      right: -18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-script)',
      fontSize: 52,
      color: 'var(--mjo-espresso)',
      transform: 'rotate(-8deg)',
      display: 'inline-block'
    }
  }, "cercana"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement(Eb3, {
    tone: "wine"
  }, "Sobre m\xED"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(34px, 4.4vw, 52px)',
      fontWeight: 500,
      lineHeight: 1.06,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, "Soy Mar\xEDa Jos\xE9, y lo legal me apasiona ", /*#__PURE__*/React.createElement(Hl3, {
    tone: "tan"
  }, "de verdad")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 18,
      lineHeight: 1.65,
      color: 'var(--text-muted)',
      margin: 0
    }
  }, "Soy abogada especializada en propiedad intelectual y creaci\xF3n de empresas. Trabajo distinto a lo tradicional: con calidez, lenguaje natural y una mirada que toma prestado lo mejor de otras industrias. Creo que proteger tus ideas y montar tu negocio puede sentirse humano, claro y hasta bonito."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      marginTop: 4
    }
  }, points.map(([icon, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-md)',
      background: 'var(--warm-100)',
      color: 'var(--mjo-wine)',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 22,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `ph ${icon}`
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      color: 'var(--text-muted)',
      margin: '2px 0 0'
    }
  }, d))))))));
}
function Contact() {
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("section", {
    id: "contacto",
    style: {
      padding: '96px 0',
      background: 'var(--bg-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrapC
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--mjo-espresso)',
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'clamp(36px, 4vw, 60px)',
      display: 'flex',
      flexDirection: 'column',
      gap: 18,
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eb3, {
    tone: "onDark"
  }, "Agenda tu consulta"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(32px, 3.6vw, 46px)',
      fontWeight: 500,
      lineHeight: 1.06,
      color: 'var(--warm-50)',
      margin: 0
    }
  }, "Cu\xE9ntame tu idea. El primer paso es ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontStyle: 'italic',
      color: 'var(--mjo-tan)'
    }
  }, "conversar")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 17,
      lineHeight: 1.6,
      color: 'var(--text-on-ink-muted)',
      margin: 0
    }
  }, "Sin compromiso y en lenguaje claro. Te respondo en menos de 24 horas h\xE1biles."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      marginTop: 8
    }
  }, [['ph-envelope-simple', 'hola@mjolegal.com'], ['ph-whatsapp-logo', '+57 300 000 0000'], ['ph-map-pin', 'Atención online · Latinoamérica']].map(([i, t]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      color: 'var(--warm-50)',
      fontFamily: 'var(--font-sans)',
      fontSize: 15
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `ph ${i}`,
    style: {
      fontSize: 20,
      color: 'var(--mjo-tan)'
    }
  }), t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--white)',
      padding: 'clamp(32px, 3.5vw, 48px)'
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      minHeight: 320,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      width: 64,
      height: 64,
      borderRadius: '50%',
      background: 'var(--ok-bg)',
      color: 'var(--ok)',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 34
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: "ph ph-check"
  })), /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 26,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, "\xA1Gracias! Te escribo pronto"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      color: 'var(--text-muted)',
      margin: 0
    }
  }, "Revisar\xE9 tu mensaje y te responder\xE9 en menos de 24 horas h\xE1biles."), /*#__PURE__*/React.createElement(B3, {
    variant: "secondary",
    size: "sm",
    onClick: () => setSent(false)
  }, "Enviar otro")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Nombre",
    placeholder: "\xBFC\xF3mo te llamas?",
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    type: "email",
    iconLeft: /*#__PURE__*/React.createElement("i", {
      className: "ph ph-envelope-simple"
    }),
    placeholder: "tu@correo.com",
    required: true
  }), /*#__PURE__*/React.createElement(Textarea, {
    label: "Cu\xE9ntame tu proyecto",
    rows: 4,
    placeholder: "En lenguaje natural, sin tecnicismos."
  }), /*#__PURE__*/React.createElement(B3, {
    type: "submit",
    fullWidth: true,
    size: "lg",
    iconRight: /*#__PURE__*/React.createElement("i", {
      className: "ph ph-paper-plane-tilt"
    })
  }, "Enviar mensaje"))))));
}
function FAQItem({
  q,
  a,
  open,
  onClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: '1px solid var(--border)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      padding: '24px 4px',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 21,
      fontWeight: 600,
      color: 'var(--text-strong)'
    }
  }, q), /*#__PURE__*/React.createElement("i", {
    className: `ph ${open ? 'ph-minus' : 'ph-plus'}`,
    style: {
      fontSize: 22,
      color: 'var(--mjo-wine)',
      flexShrink: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      maxHeight: open ? 240 : 0,
      overflow: 'hidden',
      transition: 'max-height var(--dur-slow) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      lineHeight: 1.65,
      color: 'var(--text-muted)',
      margin: '0 0 24px',
      maxWidth: 640
    }
  }, a)));
}
function FAQ() {
  const [open, setOpen] = React.useState(0);
  const faqs = [['¿Necesito saber de leyes para empezar?', 'Para nada. Justamente mi trabajo es traducir lo legal a un lenguaje claro. Tú me cuentas tu idea y yo me encargo del resto.'], ['¿Cuánto tarda registrar una marca?', 'El trámite varía según el país, pero te doy una estimación realista desde la primera conversación y te acompaño en cada etapa.'], ['¿Atiendes de forma online?', 'Sí. Trabajo con creadores y emprendedores de toda Latinoamérica de manera 100% online, con la misma cercanía que en persona.'], ['¿Y si solo tengo dudas y aún no sé qué necesito?', 'Esa es la mejor forma de empezar. Agenda una consulta y juntos definimos qué tiene sentido para tu proyecto, sin presionarte a contratar nada.']];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '96px 0',
      background: 'var(--warm-100)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrapC,
      maxWidth: 880
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 14,
      marginBottom: 36
    }
  }, /*#__PURE__*/React.createElement(Eb3, {
    tone: "tan"
  }, "Preguntas frecuentes"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(34px, 4.4vw, 50px)',
      fontWeight: 500,
      lineHeight: 1.06,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, "Resolvamos tus ", /*#__PURE__*/React.createElement(Hl3, {
    tone: "tan"
  }, "dudas"))), /*#__PURE__*/React.createElement("div", null, faqs.map(([q, a], i) => /*#__PURE__*/React.createElement(FAQItem, {
    key: q,
    q: q,
    a: a,
    open: open === i,
    onClick: () => setOpen(open === i ? -1 : i)
  })))));
}
function Footer() {
  const cols = [['Servicios', ['Propiedad Intelectual', 'Registro de marca', 'Creación de empresas', 'Contratos']], ['Explora', ['Cómo trabajo', 'Testimonios', 'Sobre mí', 'Agenda tu consulta']]];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--warm-900)',
      color: 'var(--warm-200)',
      padding: '64px 0 36px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: wrapC
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr',
      gap: 40,
      paddingBottom: 44,
      borderBottom: '1px solid rgba(255,255,255,0.1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18,
      maxWidth: 320
    }
  }, /*#__PURE__*/React.createElement(Logo3, {
    variant: "cream",
    height: 34
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      lineHeight: 1.6,
      color: 'var(--warm-300)',
      margin: 0
    }
  }, "Propiedad intelectual y creaci\xF3n de empresas, con calidez y lenguaje humano."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, ['ph-instagram-logo', 'ph-linkedin-logo', 'ph-whatsapp-logo'].map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    style: {
      display: 'inline-flex',
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.08)',
      color: 'var(--warm-100)',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 20
    }
  }, /*#__PURE__*/React.createElement("i", {
    className: `ph ${i}`
  }))))), cols.map(([h, items]) => /*#__PURE__*/React.createElement("div", {
    key: h,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 12,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: 'var(--mjo-tan)'
    }
  }, h), items.map(it => /*#__PURE__*/React.createElement("a", {
    key: it,
    href: "#",
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 15,
      color: 'var(--warm-200)'
    }
  }, it))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 24,
      flexWrap: 'wrap',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      color: 'var(--warm-400)'
    }
  }, "\xA9 2026 MJO Legal \xB7 Propiedad Intelectual"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      color: 'var(--warm-400)'
    }
  }, "Hecho con calidez para creadores y emprendedores"))));
}
Object.assign(window, {
  About,
  Contact,
  FAQ,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/parts-c.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.TestimonialCard = __ds_scope.TestimonialCard;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.StepCard = __ds_scope.StepCard;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Highlight = __ds_scope.Highlight;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

})();
