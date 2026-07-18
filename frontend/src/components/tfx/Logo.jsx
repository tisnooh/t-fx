import React from "react";

export default function Logo({ size = 28, withWordmark = true, className = "" }) {
  const imageSize = size * 2.36;

  return (
    <div className={`tfx-brand ${className}`} data-testid="tfx-logo">
      <span className="tfx-brand__mark" style={{ width: size, height: size }} aria-hidden="true">
        <img
          src="/assets/tfx-logo.png"
          alt=""
          width="1000"
          height="1000"
          style={{
            width: imageSize,
            height: imageSize,
            transform: `translate(-${size * 0.6}px, -${size * 0.67}px)`,
          }}
        />
      </span>
      {withWordmark && <span className="tfx-brand__wordmark">t<span>_</span>fx</span>}
    </div>
  );
}
