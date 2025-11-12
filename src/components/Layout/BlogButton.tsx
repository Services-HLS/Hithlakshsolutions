"use client";

import React, { Component } from "react";
import Image from "next/image";

interface BlogButtonState {
  is_visible: boolean;
}

export default class BlogButton extends Component<{}, BlogButtonState> {
  constructor(props: {}) {
    super(props);
    this.state = { is_visible: false };
  }

  componentDidMount() {
    document.addEventListener("scroll", this.toggleVisibility.bind(this));
  }

  componentWillUnmount() {
    document.removeEventListener("scroll", this.toggleVisibility.bind(this));
  }

  toggleVisibility() {
    if (window.pageYOffset > 300) {
      this.setState({ is_visible: true });
    } else {
      this.setState({ is_visible: false });
    }
  }

  openBlog() {
    window.open("https://blog.hithlakshsolutions.com", "_blank");
  }

  render() {
    const { is_visible } = this.state;
    return (
      <>
        {is_visible && (
          <div
            className="blog-button"
            style={{
              position: "fixed",
              bottom: "180px", // 👈 adjust placement as needed
              right: "0px",
              zIndex: 9999,
              cursor: "pointer",
            }}
            onClick={() => this.openBlog()}
          >
            <Image src="/images/BlogIcon.svg" alt="Blog" width={80} height={80} />
          </div>
        )}

        <style jsx>{`
          .blog-button {
            animation: floatUpDown 2s ease-in-out infinite,
                       blink 1.5s ease-in-out infinite;
          }

          @keyframes floatUpDown {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-15px);
            }
          }

        // //   @keyframes blink {
        // //     0%, 100% {
        // //       opacity: 1;
        // //     }
        // //     50% {
        // //       opacity: 0.4;
        // //     }
        //   }
        `}</style>
      </>
    );
  }
}
