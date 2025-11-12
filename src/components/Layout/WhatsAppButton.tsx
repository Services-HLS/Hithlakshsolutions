"use client";

import React, { Component } from "react";
import whatsappIcon from "../../../public/images/WhatsApp.svg";
import Image from "next/image";

interface WhatsAppButtonState {
  is_visible: boolean;
}

export default class WhatsAppButton extends Component<{}, WhatsAppButtonState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      is_visible: false,
    };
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

  // openWhatsApp() {
  //   window.open("https://api.whatsapp.com/send?phone=917795791587&text=Hello%20Hithlaksh%20Solutions");
  // }

  openWhatsApp() {
  const phone = "917795791587";
  const message = encodeURIComponent("Hello Hithlaksh Solutions");
  const url = `https://api.whatsapp.com/send?phone=${phone}&text=${message}`;
  window.open(url, "_blank");
}


  render() {
    const { is_visible } = this.state;
    return (
      <div>
        {is_visible && (
          <div className="whatsapp" onClick={() => this.openWhatsApp()}>
            <div className="whatsapp-button">
              <Image src={whatsappIcon} alt="WhatsApp" width={50} height={50} />
            </div>
          </div>
        )}
      </div>
    );
  }
}
