/**
 * 示例组件 — 用于演示代码审查功能
 * 这个组件故意包含一些常见问题
 */

import React, { useState, useEffect } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

// 问题1: 没有 memo 优化，父组件每次渲染都会重渲染
export function SearchBar({ onSearch, placeholder }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  // 问题2: 没有防抖，每次输入都会触发搜索
  useEffect(() => {
    fetch(`/api/search?q=${query}`)  // 问题3: 没有对 query 做 URL 编码
      .then(res => res.json())
      .then(data => setResults(data));
  }, [query]);

  // 问题4: dangerouslySetInnerHTML 存在 XSS 风险
  const renderResult = (item: any) => (
    <div
      key={item.id}
      dangerouslySetInnerHTML={{ __html: item.title }}
      onClick={() => onSearch(item.title)}
    />
  );

  return (
    <div>
      {/* 问题5: 缺少 label，可访问性差 */}
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder={placeholder}
      />
      <button onClick={() => onSearch(query)}>搜索</button>
      <div>
        {results.map(renderResult)}
      </div>
    </div>
  );
}
