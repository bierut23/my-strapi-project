import type { Schema, Struct } from '@strapi/strapi';

export interface ElementsFeatureCard extends Struct.ComponentSchema {
  collectionName: 'components_elements_feature_cards';
  info: {
    description: 'Ma\u0142a karta opisuj\u0105ca jedn\u0105 cech\u0119 lub korzy\u015B\u0107';
    displayName: 'Karta z cech\u0105';
    icon: 'star';
  };
  attributes: {
    content: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProductFeature extends Struct.ComponentSchema {
  collectionName: 'components_product_features';
  info: {
    description: '';
    displayName: 'Product Feature';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedImageWithText extends Struct.ComponentSchema {
  collectionName: 'components_shared_image_with_texts';
  info: {
    description: 'Blok do naprzemiennego uk\u0142adania tekstu i zdj\u0119\u0107.';
    displayName: 'Blok Tekst ze Zdj\u0119ciem';
    icon: 'align-justify';
  };
  attributes: {
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images' | 'videos'> &
      Schema.Attribute.Required;
    imagePosition: Schema.Attribute.Enumeration<['Lewo', 'Prawo']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Lewo'>;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    description: 'Uniwersalny komponent do wy\u015Bwietlania obraz\u00F3w i film\u00F3w';
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    alt: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 255;
      }>;
    autoplay: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    caption: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    file: Schema.Attribute.Media<'images' | 'videos'> &
      Schema.Attribute.Required;
    loop: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    showControls: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'elements.feature-card': ElementsFeatureCard;
      'product.feature': ProductFeature;
      'shared.image-with-text': SharedImageWithText;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
    }
  }
}
