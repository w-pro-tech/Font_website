/* @ds-bundle: {"format":4,"namespace":"Fonti","components":[{"name":"Button"},{"name":"Input"},{"name":"SourceChip"},{"name":"ChatMessage"},{"name":"ChatWidget"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;

  function cx() {
    return Array.prototype.slice.call(arguments).filter(Boolean).join(' ');
  }

  function Icon(props) {
    var paths = {
      file: [h('path', { key: 1, d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }), h('path', { key: 2, d: 'M14 3v5h5M9 13h6M9 17h4' })],
      send: [h('path', { key: 1, d: 'M4 12l16-8-6 16-2.5-6.5z' }), h('path', { key: 2, d: 'M11.5 13.5L20 4' })],
      chat: [h('path', { key: 1, d: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z' })],
      close: [h('path', { key: 1, d: 'M6 6l12 12M18 6L6 18' })],
      user: [h('circle', { key: 1, cx: 12, cy: 8, r: 4 }), h('path', { key: 2, d: 'M4 21a8 8 0 0 1 16 0' })]
    };
    return h('svg', {
      className: cx('ft-icon', props.className),
      width: props.size || 20, height: props.size || 20, viewBox: '0 0 24 24',
      fill: 'none', stroke: 'currentColor', strokeWidth: 1.75,
      strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true'
    }, paths[props.name]);
  }

  function Button(props) {
    var variant = props.variant || 'secondary';
    var size = props.size || 'md';
    var rest = Object.assign({}, props);
    delete rest.variant; delete rest.size; delete rest.className; delete rest.children;
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('ft-btn', 'ft-btn-' + variant, 'ft-btn-' + size, props.className)
    }), props.children);
  }

  function Input(props) {
    var id = props.id || ('ft-in-' + (props.label || 'campo').toLowerCase().replace(/[^a-z0-9]+/g, '-'));
    var rest = Object.assign({}, props);
    delete rest.label; delete rest.hint; delete rest.error; delete rest.className;
    return h('div', { className: cx('ft-field', props.className) },
      props.label ? h('label', { className: 'ft-label', htmlFor: id }, props.label) : null,
      h('input', Object.assign({}, rest, {
        id: id,
        className: cx('ft-input', props.error && 'ft-input-error'),
        'aria-invalid': props.error ? 'true' : undefined
      })),
      props.error ? h('p', { className: 'ft-hint ft-hint-error' }, props.error)
        : props.hint ? h('p', { className: 'ft-hint' }, props.hint) : null
    );
  }

  function SourceChip(props) {
    var label = props.document + (props.page ? ' · p. ' + props.page : '');
    var Tag = props.href ? 'a' : 'span';
    return h(Tag, {
      className: 'ft-source', href: props.href, title: 'Fonte: ' + label
    }, h(Icon, { name: 'file', size: 14 }), h('span', null, label));
  }

  function ChatMessage(props) {
    var role = props.role || 'assistant';
    if (role === 'user') {
      return h('div', { className: 'ft-msg ft-msg-user' }, h('div', { className: 'ft-bubble' }, props.children));
    }
    var unanswered = props.status === 'unanswered';
    return h('div', { className: cx('ft-msg ft-msg-assistant', unanswered && 'ft-msg-unanswered') },
      h('div', { className: 'ft-bubble' },
        h('div', null, props.children),
        props.sources && props.sources.length
          ? h('div', { className: 'ft-sources' }, props.sources.map(function (s, i) {
              return h(SourceChip, Object.assign({ key: i }, s));
            }))
          : null,
        unanswered
          ? h('div', { className: 'ft-handoff' },
              h(Button, { variant: 'secondary', size: 'sm', onClick: props.onHandoff },
                h(Icon, { name: 'user', size: 16 }), 'Falar com a equipa'))
          : null
      )
    );
  }

  function ChatWidget(props) {
    var _s = React.useState(''), text = _s[0], setText = _s[1];
    var messages = props.messages || [];
    function submit(e) {
      e.preventDefault();
      if (!text.trim()) return;
      if (props.onSend) props.onSend(text.trim());
      setText('');
    }
    return h('section', { className: 'ft-widget', 'aria-label': 'Assistente ' + (props.title || '') },
      h('header', { className: 'ft-widget-head' },
        h('div', { className: 'ft-avatar' }, (props.title || 'F').charAt(0)),
        h('div', { className: 'ft-widget-titles' },
          h('p', { className: 'ft-widget-title' }, props.title || 'Assistente'),
          h('p', { className: 'ft-widget-sub' }, props.subtitle || 'Responde com base nos nossos documentos')),
        h('button', { type: 'button', className: 'ft-icon-btn', 'aria-label': 'Fechar', onClick: props.onClose },
          h(Icon, { name: 'close', size: 18 }))
      ),
      h('div', { className: 'ft-widget-body' }, messages.map(function (m, i) {
        return h(ChatMessage, { key: i, role: m.role, sources: m.sources, status: m.status }, m.text);
      })),
      h('form', { className: 'ft-widget-compose', onSubmit: submit },
        h('input', {
          className: 'ft-input', placeholder: props.placeholder || 'Escreva a sua pergunta…',
          'aria-label': 'Mensagem', value: text, onChange: function (e) { setText(e.target.value); }
        }),
        h('button', { type: 'submit', className: 'ft-send', 'aria-label': 'Enviar' }, h(Icon, { name: 'send', size: 18 }))
      ),
      h('p', { className: 'ft-widget-foot' }, 'Com tecnologia Fonti')
    );
  }

  window.Fonti = Object.assign(window.Fonti || {}, {
    Button: Button, Input: Input, SourceChip: SourceChip, ChatMessage: ChatMessage, ChatWidget: ChatWidget
  });
})();
