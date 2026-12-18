import { afterEach, describe, expect, it, vi } from 'vitest';
import newRelicSnippet from '../src/site/_data/newRelicSnippet.js';

// constants.enableNewRelic は import 時に環境変数を読むので、環境変数を設定してからモジュールを読み込み直す
const renderMainLayout = async (enableNewRelic: string) => {
  vi.stubEnv('ENABLE_NEW_RELIC', enableNewRelic);
  vi.resetModules();
  const { render } = await import('../src/site/_includes/layouts/main.11ty');
  return render({ content: '', pageTitle: 'test', page: { url: '/' }, newRelicSnippet });
};

describe('main レイアウトの New Relic スニペット', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('スニペットファイルに New Relic のブラウザエージェントが入っている', () => {
    expect(newRelicSnippet).toContain('NREUM');
  });

  it('ENABLE_NEW_RELIC=true のとき <head> 内にスニペットが出力される', async () => {
    const html = await renderMainLayout('true');
    const head = html.slice(0, html.indexOf('</head>'));
    expect(head).toContain(newRelicSnippet);
  });

  it('ENABLE_NEW_RELIC が true でないときはスニペットが出力されない', async () => {
    const html = await renderMainLayout('false');
    expect(html).not.toContain('NREUM');
  });
});
