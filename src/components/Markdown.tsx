import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeHighlight from 'rehype-highlight';
import { CodeBlock } from './CodeBlock';

function resolveUrl(url: string | undefined, repository: string, kind: 'blob' | 'raw') {
  if (!url) return url;
  if (/^(https?:|mailto:|tel:|#|data:)/i.test(url)) return url;
  const clean = url.replace(/^\.?\//, '');
  return `${repository}/${kind}/HEAD/${clean}`;
}

export function Markdown({ content, repository }: { content: string; repository: string }) {
  return (
    <div className="markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug, [rehypeHighlight, { detect: false }]]}
        components={{
          a: ({ node: _node, href, children, ...rest }) => {
            const resolved = resolveUrl(href, repository, 'blob');
            const external = resolved?.startsWith('http');
            return (
              <a
                href={resolved}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                {...rest}
              >
                {children}
              </a>
            );
          },
          img: ({ node: _node, src, alt, ...rest }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={resolveUrl(typeof src === 'string' ? src : undefined, repository, 'raw')}
              alt={alt ?? ''}
              loading="lazy"
              {...rest}
            />
          ),
          pre: ({ node: _node, ...rest }) => <CodeBlock {...rest} />,
          table: ({ node: _node, ...rest }) => (
            <div className="table-wrap">
              <table {...rest} />
            </div>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
