// src/components/SkeletonLoader.jsx
import React from 'react';

export function MenuItemSkeleton() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-header">
        <div className="skeleton-icon shimmer"></div>
        <div className="skeleton-badge shimmer"></div>
      </div>
      <div className="skeleton-content">
        <div className="skeleton-title shimmer"></div>
        <div className="skeleton-description shimmer"></div>
        <div className="skeleton-description short shimmer"></div>
        <div className="skeleton-meta">
          <div className="skeleton-tag shimmer"></div>
          <div className="skeleton-price shimmer"></div>
        </div>
      </div>
      <div className="skeleton-button shimmer"></div>
    </div>
  );
}

export function MenuGridSkeleton() {
  return (
    <div className="menu-grid">
      {[...Array(6)].map((_, i) => (
        <MenuItemSkeleton key={i} />
      ))}
    </div>
  );
}