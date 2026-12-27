import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// GitHub flavoured markdown, so tables and strikethrough render
const Markdown = ({children}) => <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>;

export default Markdown;
