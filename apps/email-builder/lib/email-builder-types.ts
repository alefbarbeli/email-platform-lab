export type BlockType = "header" | "hero" | "text" | "image" | "footer"

export interface HeaderProps {
  title: string
  subtitle: string
  backgroundColor: string
  textColor: string
}

export interface HeroProps {
  heading: string
  subheading: string
  buttonText: string
  buttonUrl: string
  backgroundColor: string
  textColor: string
}

export interface TextProps {
  content: string
  fontSize: string
  textColor: string
  backgroundColor: string
}

export interface ImageProps {
  src: string
  alt: string
  width: string
  borderRadius: string
}

export interface FooterProps {
  companyName: string
  address: string
  unsubscribeText: string
  backgroundColor: string
  textColor: string
}

export type BlockProps = HeaderProps | HeroProps | TextProps | ImageProps | FooterProps

export interface EmailBlock {
  id: string
  type: BlockType
  props: BlockProps
}

export const DEFAULT_PROPS: Record<BlockType, BlockProps> = {
  header: {
    title: "Company Name",
    subtitle: "Your tagline here",
    backgroundColor: "#1e293b",
    textColor: "#ffffff",
  } as HeaderProps,
  hero: {
    heading: "Welcome to our newsletter",
    subheading: "Stay updated with the latest news and offers.",
    buttonText: "Get Started",
    buttonUrl: "https://example.com",
    backgroundColor: "#3b82f6",
    textColor: "#ffffff",
  } as HeroProps,
  text: {
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    fontSize: "16px",
    textColor: "#334155",
    backgroundColor: "#ffffff",
  } as TextProps,
  image: {
    src: "https://placehold.co/600x300/e2e8f0/64748b?text=Your+Image+Here",
    alt: "Placeholder image",
    width: "100%",
    borderRadius: "8px",
  } as ImageProps,
  footer: {
    companyName: "Company Inc.",
    address: "123 Main St, City, ST 12345",
    unsubscribeText: "Unsubscribe from these emails",
    backgroundColor: "#f1f5f9",
    textColor: "#64748b",
  } as FooterProps,
}

export const DEFAULT_TEMPLATE: EmailBlock[] = [
  {
    id: "block-1",
    type: "header",
    props: { ...DEFAULT_PROPS.header } as HeaderProps,
  },
  {
    id: "block-2",
    type: "hero",
    props: { ...DEFAULT_PROPS.hero } as HeroProps,
  },
  {
    id: "block-3",
    type: "text",
    props: {
      content:
        "Hi there! Thanks for subscribing to our newsletter. We are excited to share our latest updates with you.",
      fontSize: "16px",
      textColor: "#334155",
      backgroundColor: "#ffffff",
    } as TextProps,
  },
  {
    id: "block-4",
    type: "image",
    props: { ...DEFAULT_PROPS.image } as ImageProps,
  },
  {
    id: "block-5",
    type: "footer",
    props: { ...DEFAULT_PROPS.footer } as FooterProps,
  },
]
