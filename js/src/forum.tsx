import app from 'flarum/forum/app';
import { extend } from 'flarum/common/extend';
import TextEditor from 'flarum/common/components/TextEditor';
import Tooltip from 'flarum/common/components/Tooltip';
import Button from 'flarum/common/components/Button';
import ComposerPostPreview from 'flarum/forum/components/ComposerPostPreview';

app.initializers.add('hadi-composer-preview', () => {
  // 1. Initialize local preview state in TextEditor oninit
  extend(TextEditor.prototype, 'oninit', function (this: any) {
    this.previewActive = false;
  });

  // 2. Add or override control items
  extend(TextEditor.prototype, 'controlItems', function (this: any, items) {
    // Hide default page-level preview button to avoid duplicate actions
    if (items.has('preview')) {
      items.remove('preview');
    }

    const isPrevActive = this.previewActive;
    items.add(
      'preview-toggle',
      <Tooltip text={app.translator.trans(isPrevActive ? 'core.ref.edit' : 'core.forum.composer.preview_tooltip')}>
        <Button
          icon={isPrevActive ? 'fas fa-edit' : 'far fa-eye'}
          className="Button Button--icon Button--preview-toggle"
          onclick={(e: Event) => {
            e.preventDefault();
            
            // Sync heights when switching from preview back to edit mode
            if (this.previewActive) {
              const previewEl = this.$('.TextEditor-previewContainer')[0];
              const editorEl = this.attrs.composer.editor?.el;
              if (previewEl && editorEl) {
                editorEl.style.height = previewEl.style.height;
              }
            }

            this.previewActive = !this.previewActive;
            m.redraw();
          }}
        />
      </Tooltip>,
      -10 // Near submit button
    );
  });

  // 3. Inject preview area inside TextEditor view
  extend(TextEditor.prototype, 'view', function (this: any, vnode) {
    const editor = this.attrs.composer.editor;

    if (this.previewActive) {
      // Add css modifier class to TextEditor
      vnode.attrs.className = (vnode.attrs.className || '') + ' preview-active';

      // Remove Composer-flexible from textarea so Flarum's resize handler targets the preview instead
      if (editor && editor.el) {
        editor.el.classList.remove('Composer-flexible');
      }

      // Find the index of the editorContainer
      const editorIndex = vnode.children.findIndex(
        (child: any) =>
          child &&
          child.attrs &&
          child.attrs.className &&
          child.attrs.className.includes('TextEditor-editorContainer')
      );

      if (editorIndex !== -1) {
        const hasPreview = vnode.children.some(
          (child: any) =>
            child &&
            child.attrs &&
            child.attrs.className &&
            child.attrs.className.includes('TextEditor-previewContainer')
        );

        if (!hasPreview) {
          // Splice inline preview container into Mithril children tree
          vnode.children.splice(
            editorIndex + 1,
            0,
            <div
              className="TextEditor-previewContainer Post-body Composer-flexible"
              oncreate={(previewVnode: any) => {
                // Initialize height from the textarea's current style height
                if (editor && editor.el) {
                  previewVnode.dom.style.height = editor.el.style.height;
                }
              }}
              onupdate={(previewVnode: any) => {
                // Keep heights synced if anything changes
                if (editor && editor.el && !previewVnode.dom.style.height && editor.el.style.height) {
                  previewVnode.dom.style.height = editor.el.style.height;
                }
              }}
            >
              <ComposerPostPreview className="Post-preview" composer={this.attrs.composer} />
            </div>
          );
        }
      }
    } else {
      // Add Composer-flexible back to textarea when not in preview mode
      if (editor && editor.el) {
        editor.el.classList.add('Composer-flexible');
      }
    }
  });
});
