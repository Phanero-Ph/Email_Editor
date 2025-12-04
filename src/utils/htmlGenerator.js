export function generateEmailHTML(blocks, canvasBackgroundColor = '#ffffff') {
  const styles = `
    <style>
      body {
        margin: 0;
        padding: 0;
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
      }
      .email-container {
        max-width: 600px;
        margin: 0 auto;
        background-color: ${canvasBackgroundColor};
      }
      table {
        border-collapse: collapse;
        width: 100%;
        mso-table-lspace: 0pt;
        mso-table-rspace: 0pt;
      }
      td {
        padding: 0;
        mso-line-height-rule: exactly;
      }
      img {
        border: 0;
        outline: none;
        text-decoration: none;
        -ms-interpolation-mode: bicubic;
      }
      a {
        text-decoration: none;
      }
    </style>
  `;

  const blocksHTML = blocks.map(block => generateBlockHTML(block)).join('');

  return `
<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="x-apple-disable-message-reformatting">
  <title>Email Template</title>
  ${styles}
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f4; min-height: 100vh;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f4f4f4; min-height: 100vh;">
    <tr>
      <td align="center" style="padding: 20px 0;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" class="email-container" style="max-width: 600px; width: 100%; background-color: ${canvasBackgroundColor};">
          ${blocksHTML}
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

function generateBlockHTML(block) {
  const padding = block.padding || { top: 0, right: 0, bottom: 0, left: 0 };
  const paddingStyle = `padding: ${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px;`;

  switch (block.type) {
    case 'text':
      const textBgColor = block.backgroundColor && block.backgroundColor !== 'transparent' ? block.backgroundColor : 'transparent';
      return `
        <tr>
          <td style="${paddingStyle} text-align: ${block.textAlign || 'left'};">
            <div style="font-size: ${block.fontSize}px; font-family: ${block.fontFamily}; color: ${block.color}; background-color: ${textBgColor}; line-height: 1.6; letter-spacing: -0.01em;">
              ${escapeHtml(block.content || '').replace(/\n/g, '<br />')}
            </div>
          </td>
        </tr>
      `;

    case 'image':
      const imageLink = block.link ? `<a href="${escapeHtml(block.link)}" style="display: block;">` : '';
      const imageLinkClose = block.link ? '</a>' : '';
      return `
        <tr>
          <td style="${paddingStyle}">
            ${imageLink}
            <img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt)}" style="width: ${block.width}; height: ${block.height}; display: block; max-width: 100%;" />
            ${imageLinkClose}
          </td>
        </tr>
      `;

    case 'button':
      const buttonPadding = block.padding || { top: 12, right: 24, bottom: 12, left: 24 };
      return `
        <tr>
          <td style="${paddingStyle} text-align: ${block.textAlign || 'center'};">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0">
              <tr>
                <td style="background-color: ${block.backgroundColor}; border-radius: ${block.borderRadius}px; padding: ${buttonPadding.top}px ${buttonPadding.right}px ${buttonPadding.bottom}px ${buttonPadding.left}px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);">
                  <a href="${escapeHtml(block.link)}" style="display: inline-block; color: ${block.color}; text-decoration: none; font-size: ${block.fontSize}px; font-weight: 600;">
                    ${escapeHtml(block.text || 'Click Here')}
                  </a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case 'divider':
      return `
        <tr>
          <td style="${paddingStyle}">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
              <tr>
                <td style="border-top: ${block.height}px solid ${block.color};"></td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case 'heading':
      const headingTag = block.tag || 'h1';
      return `
        <tr>
          <td style="${paddingStyle} text-align: ${block.textAlign || 'left'};">
            <${headingTag} style="font-size: ${block.fontSize}px; font-family: ${block.fontFamily}; color: ${block.color}; font-weight: ${block.fontWeight || 'bold'}; margin: 0; padding: 0;">
              ${escapeHtml(block.content || '')}
            </${headingTag}>
          </td>
        </tr>
      `;

    case 'list':
      const listTag = block.listType === 'ordered' ? 'ol' : 'ul';
      const listItems = (block.items || []).map(item => 
        `<li style="margin-bottom: 8px;">${escapeHtml(item)}</li>`
      ).join('');
      return `
        <tr>
          <td style="${paddingStyle}">
            <${listTag} style="font-size: ${block.fontSize}px; font-family: ${block.fontFamily}; color: ${block.color}; margin: 0; padding-left: 20px;">
              ${listItems}
            </${listTag}>
          </td>
        </tr>
      `;

    case 'quote':
      return `
        <tr>
          <td style="${paddingStyle}">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
              <tr>
                <td style="border-left: 4px solid ${block.borderColor || '#007bff'}; background-color: ${block.backgroundColor || '#f5f5f5'}; padding: ${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px; font-style: italic;">
                  <div style="font-size: ${block.fontSize}px; font-family: ${block.fontFamily}; color: ${block.color};">
                    ${escapeHtml(block.content || '')}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case 'twoColumn':
      const leftChildren = block.leftChildren || [];
      const rightChildren = block.rightChildren || [];
      
      // Generate nested block HTML as table rows for proper email compatibility
      const generateNestedBlockHTML = (childBlock) => {
        const childPadding = childBlock.padding || { top: 0, right: 0, bottom: 0, left: 0 };
        const childPaddingStyle = `padding: ${childPadding.top}px ${childPadding.right}px ${childPadding.bottom}px ${childPadding.left}px;`;
        
        switch (childBlock.type) {
          case 'text':
            const textBgColor = childBlock.backgroundColor && childBlock.backgroundColor !== 'transparent' ? childBlock.backgroundColor : 'transparent';
            return `<tr><td style="${childPaddingStyle} text-align: ${childBlock.textAlign || 'left'};"><div style="font-size: ${childBlock.fontSize}px; font-family: ${childBlock.fontFamily}; color: ${childBlock.color}; background-color: ${textBgColor}; line-height: 1.6;">${escapeHtml(childBlock.content || '').replace(/\n/g, '<br />')}</div></td></tr>`;
          
          case 'heading':
            const headingTag = childBlock.tag || 'h1';
            return `<tr><td style="${childPaddingStyle} text-align: ${childBlock.textAlign || 'left'};"><${headingTag} style="font-size: ${childBlock.fontSize}px; font-family: ${childBlock.fontFamily}; color: ${childBlock.color}; font-weight: ${childBlock.fontWeight || 'bold'}; margin: 0; padding: 0;">${escapeHtml(childBlock.content || '')}</${headingTag}></td></tr>`;
          
          case 'image':
            const imageLink = childBlock.link ? `<a href="${escapeHtml(childBlock.link)}" style="display: block;">` : '';
            const imageLinkClose = childBlock.link ? '</a>' : '';
            return `<tr><td style="${childPaddingStyle}">${imageLink}<img src="${escapeHtml(childBlock.src)}" alt="${escapeHtml(childBlock.alt)}" style="width: ${childBlock.width}; height: ${childBlock.height}; display: block; max-width: 100%;" />${imageLinkClose}</td></tr>`;
          
          case 'button':
            const buttonPadding = childBlock.padding || { top: 12, right: 24, bottom: 12, left: 24 };
            return `<tr><td style="${childPaddingStyle} text-align: ${childBlock.textAlign || 'center'};"><table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td style="background-color: ${childBlock.backgroundColor}; border-radius: ${childBlock.borderRadius}px; padding: ${buttonPadding.top}px ${buttonPadding.right}px ${buttonPadding.bottom}px ${buttonPadding.left}px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);"><a href="${escapeHtml(childBlock.link)}" style="display: inline-block; color: ${childBlock.color}; text-decoration: none; font-size: ${childBlock.fontSize}px; font-weight: 600;">${escapeHtml(childBlock.text || 'Click Here')}</a></td></tr></table></td></tr>`;
          
          case 'list':
            const listTag = childBlock.listType === 'ordered' ? 'ol' : 'ul';
            const listItems = (childBlock.items || []).map(item => `<li style="margin-bottom: 8px;">${escapeHtml(item)}</li>`).join('');
            return `<tr><td style="${childPaddingStyle}"><${listTag} style="font-size: ${childBlock.fontSize}px; font-family: ${childBlock.fontFamily}; color: ${childBlock.color}; margin: 0; padding-left: 20px;">${listItems}</${listTag}></td></tr>`;
          
          case 'quote':
            return `<tr><td style="${childPaddingStyle}"><table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%"><tr><td style="border-left: 4px solid ${childBlock.borderColor || '#007bff'}; background-color: ${childBlock.backgroundColor || '#f5f5f5'}; padding: ${childPadding.top}px ${childPadding.right}px ${childPadding.bottom}px ${childPadding.left}px; font-style: italic;"><div style="font-size: ${childBlock.fontSize}px; font-family: ${childBlock.fontFamily}; color: ${childBlock.color};">${escapeHtml(childBlock.content || '')}</div></td></tr></table></td></tr>`;
          
          case 'divider':
            return `<tr><td style="${childPaddingStyle}"><table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%"><tr><td style="border-top: ${childBlock.height}px solid ${childBlock.color};"></td></tr></table></td></tr>`;
          
          case 'spacer':
            return `<tr><td style="height: ${childBlock.height}px; line-height: ${childBlock.height}px;">&nbsp;</td></tr>`;
          
          case 'header':
            let childHeaderContentHTML = '';
            if (childBlock.logo || childBlock.content) {
              const childLogoPart = childBlock.logo ? `
                <td style="vertical-align: middle; padding-right: ${childBlock.logo && childBlock.content ? (childBlock.logoMarginRight || 15) : 0}px;">
                  ${childBlock.logoLink ? `<a href="${escapeHtml(childBlock.logoLink)}" style="display: inline-block;">` : ''}
                  <img src="${escapeHtml(childBlock.logo)}" alt="${escapeHtml(childBlock.logoAlt || 'Logo')}" style="max-width: ${childBlock.logoWidth || '150px'}; height: ${childBlock.logoHeight || 'auto'}; display: block;" />
                  ${childBlock.logoLink ? '</a>' : ''}
                </td>
              ` : '';
              
              const childTextPart = childBlock.content ? `
                <td style="vertical-align: middle;">
                  <div style="font-size: ${childBlock.fontSize}px; font-family: ${childBlock.fontFamily || 'Arial, sans-serif'}; color: ${childBlock.color || '#333333'}; font-weight: ${childBlock.fontWeight || 'normal'};">
                    ${escapeHtml(childBlock.content)}
                  </div>
                </td>
              ` : '';
              
              const childAlignStyle = childBlock.textAlign === 'left' ? 'left' : childBlock.textAlign === 'right' ? 'right' : 'center';
              
              childHeaderContentHTML = `
                <tr>
                  <td style="text-align: ${childAlignStyle};">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="${childAlignStyle}" style="margin: 0 auto;">
                      <tr>
                        ${childLogoPart}
                        ${childTextPart}
                      </tr>
                    </table>
                  </td>
                </tr>
              `;
            }
            
            const childNavHTML = childBlock.navigation && childBlock.navigation.length > 0 ? `
              <tr>
                <td style="text-align: ${childBlock.navAlign || 'center'}; padding-top: ${childBlock.navMarginTop || 15}px;">
                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="${childBlock.navAlign || 'center'}">
                    <tr>
                      ${childBlock.navigation.map((item, index) => `
                        <td style="padding: 0 5px;">
                          <a href="${escapeHtml(item.url || '#')}" style="color: ${childBlock.navColor || childBlock.color || '#333333'}; text-decoration: none; font-size: ${childBlock.navFontSize || childBlock.fontSize || 14}px; ${childBlock.navUnderline ? `border-bottom: 2px solid ${childBlock.navColor || childBlock.color || '#333333'};` : ''}">
                            ${escapeHtml(item.label || 'Link')}
                          </a>
                        </td>
                      `).join('')}
                    </tr>
                  </table>
                </td>
              </tr>
            ` : '';
            
            const childDividerHTML = childBlock.showDivider ? `
              <tr>
                <td style="padding-top: ${childBlock.dividerMarginTop || 20}px;">
                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                    <tr>
                      <td style="border-top: ${childBlock.dividerHeight || 1}px solid ${childBlock.dividerColor || '#e0e0e0'};"></td>
                    </tr>
                  </table>
                </td>
              </tr>
            ` : '';
            
            return `<tr><td style="${childPaddingStyle} background-color: ${childBlock.backgroundColor || '#f8f9fa'};"><table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">${childHeaderContentHTML}${childNavHTML}${childDividerHTML}</table></td></tr>`;
          
          case 'footer':
            return `<tr><td style="${childPaddingStyle} background-color: ${childBlock.backgroundColor || '#f8f9fa'};"><table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%"><tr><td style="border-top: 1px solid #e0e0e0; padding-top: 20px; text-align: ${childBlock.textAlign || 'center'};"><div style="font-size: ${childBlock.fontSize}px; font-family: ${childBlock.fontFamily}; color: ${childBlock.color}; margin-bottom: 10px;">${escapeHtml(childBlock.content || '© 2024 Your Company. All rights reserved.')}</div>${childBlock.unsubscribeText ? `<div style="font-size: 12px; color: #999; margin-top: 10px;"><a href="#" style="color: #999; text-decoration: underline;">${escapeHtml(childBlock.unsubscribeText)}</a></div>` : ''}</td></tr></table></td></tr>`;
          
          default:
            return '';
        }
      };
      
      const leftContent = leftChildren.length > 0 
        ? leftChildren.map(child => generateNestedBlockHTML(child)).join('')
        : `<tr><td style="min-height: 100px; padding: 20px; color: #999; text-align: center;">${escapeHtml(block.leftContent || 'Left Column Content')}</td></tr>`;
      const rightContent = rightChildren.length > 0 
        ? rightChildren.map(child => generateNestedBlockHTML(child)).join('')
        : `<tr><td style="min-height: 100px; padding: 20px; color: #999; text-align: center;">${escapeHtml(block.rightContent || 'Right Column Content')}</td></tr>`;
      
      return `
        <tr>
          <td style="${paddingStyle}">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
              <tr>
                <td width="48%" style="padding: 10px; vertical-align: top;">
                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                    ${leftContent}
                  </table>
                </td>
                <td width="4%"></td>
                <td width="48%" style="padding: 10px; vertical-align: top;">
                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                    ${rightContent}
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case 'social':
      const socialLinks = (block.links || []).map(link => {
        const icon = link.icon || link.platform;
        return `<a href="${escapeHtml(link.url)}" style="display: inline-block; margin: 0 8px; text-decoration: none; color: ${block.iconColor || '#333'}; font-size: ${block.iconSize || 24}px;" title="${escapeHtml(link.platform)}">${icon}</a>`;
      }).join('');
      return `
        <tr>
          <td style="${paddingStyle} text-align: ${block.align || 'center'};">
            ${socialLinks}
          </td>
        </tr>
      `;

    case 'header':
      // Create horizontal layout for logo and text
      let headerContentHTML = '';
      if (block.logo || block.content) {
        const logoPart = block.logo ? `
          <td style="vertical-align: middle; padding-right: ${block.logo && block.content ? (block.logoMarginRight || 15) : 0}px;">
            ${block.logoLink ? `<a href="${escapeHtml(block.logoLink)}" style="display: inline-block;">` : ''}
            <img src="${escapeHtml(block.logo)}" alt="${escapeHtml(block.logoAlt || 'Logo')}" style="max-width: ${block.logoWidth || '150px'}; height: ${block.logoHeight || 'auto'}; display: block;" />
            ${block.logoLink ? '</a>' : ''}
          </td>
        ` : '';
        
        const textPart = block.content ? `
          <td style="vertical-align: middle;">
            <div style="font-size: ${block.fontSize}px; font-family: ${block.fontFamily || 'Arial, sans-serif'}; color: ${block.color || '#333333'}; font-weight: ${block.fontWeight || 'normal'};">
              ${escapeHtml(block.content)}
            </div>
          </td>
        ` : '';
        
        const alignStyle = block.textAlign === 'left' ? 'left' : block.textAlign === 'right' ? 'right' : 'center';
        
        headerContentHTML = `
          <tr>
            <td style="text-align: ${alignStyle};">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="${alignStyle}" style="margin: 0 auto;">
                <tr>
                  ${logoPart}
                  ${textPart}
                </tr>
              </table>
            </td>
          </tr>
        `;
      }
      
      const navHTML = block.navigation && block.navigation.length > 0 ? `
        <tr>
          <td style="text-align: ${block.navAlign || 'center'}; padding-top: ${block.navMarginTop || 15}px;">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="${block.navAlign || 'center'}">
              <tr>
                ${block.navigation.map((item, index) => `
                  <td style="padding: 0 5px;">
                    <a href="${escapeHtml(item.url || '#')}" style="color: ${block.navColor || block.color || '#333333'}; text-decoration: none; font-size: ${block.navFontSize || block.fontSize || 14}px; ${block.navUnderline ? `border-bottom: 2px solid ${block.navColor || block.color || '#333333'};` : ''}">
                      ${escapeHtml(item.label || 'Link')}
                    </a>
                  </td>
                `).join('')}
              </tr>
            </table>
          </td>
        </tr>
      ` : '';
      
      const dividerHTML = block.showDivider ? `
        <tr>
          <td style="padding-top: ${block.dividerMarginTop || 20}px;">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
              <tr>
                <td style="border-top: ${block.dividerHeight || 1}px solid ${block.dividerColor || '#e0e0e0'};"></td>
              </tr>
            </table>
          </td>
        </tr>
      ` : '';
      
      return `
        <tr>
          <td style="${paddingStyle} background-color: ${block.backgroundColor || '#f8f9fa'};">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
              ${headerContentHTML}
              ${navHTML}
              ${dividerHTML}
            </table>
          </td>
        </tr>
      `;

    case 'footer':
      return `
        <tr>
          <td style="${paddingStyle} background-color: ${block.backgroundColor || '#f8f9fa'};">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
              <tr>
                <td style="border-top: 1px solid #e0e0e0; padding-top: 20px; text-align: ${block.textAlign || 'center'};">
                  <div style="font-size: ${block.fontSize}px; font-family: ${block.fontFamily}; color: ${block.color}; margin-bottom: 10px;">
                    ${escapeHtml(block.content || '© 2024 Your Company. All rights reserved.')}
                  </div>
                  ${block.unsubscribeText ? `
                    <div style="font-size: 12px; color: #999; margin-top: 10px;">
                      <a href="#" style="color: #999; text-decoration: underline;">${escapeHtml(block.unsubscribeText)}</a>
                    </div>
                  ` : ''}
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `;

    case 'spacer':
      return `
        <tr>
          <td style="height: ${block.height}px; line-height: ${block.height}px;">&nbsp;</td>
        </tr>
      `;

    case 'html':
      return `
        <tr>
          <td style="${paddingStyle}">
            <div style="font-size: ${block.fontSize || 14}px; font-family: ${block.fontFamily || 'Arial, sans-serif'};">
              ${block.html || ''}
            </div>
          </td>
        </tr>
      `;

    case 'video':
      const getVideoEmbedUrl = (url) => {
        if (!url) return null;
        
        // YouTube
        if (url.includes('youtube.com') || url.includes('youtu.be')) {
          let videoId = '';
          if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1].split('?')[0];
          } else if (url.includes('youtube.com/watch?v=')) {
            videoId = url.split('watch?v=')[1].split('&')[0];
          } else if (url.includes('youtube.com/embed/')) {
            videoId = url.split('embed/')[1].split('?')[0];
          }
          return `https://www.youtube.com/embed/${videoId}`;
        }
        
        // Vimeo
        if (url.includes('vimeo.com')) {
          const videoId = url.split('vimeo.com/')[1].split('?')[0];
          return `https://player.vimeo.com/video/${videoId}`;
        }
        
        return null;
      };

      const videoEmbedUrl = getVideoEmbedUrl(block.url);
      
      if (videoEmbedUrl) {
        return `
          <tr>
            <td style="${paddingStyle} text-align: ${block.align || 'center'};">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%;">
                    <iframe
                      src="${escapeHtml(videoEmbedUrl)}"
                      style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowfullscreen
                      title="Video"
                    ></iframe>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        `;
      } else {
        return `
          <tr>
            <td style="${paddingStyle} text-align: ${block.align || 'center'};">
              <div style="padding: 40px; background-color: #f5f5f5; border: 2px dashed #ccc; border-radius: 8px; color: #666;">
                <p>Enter a YouTube or Vimeo URL</p>
              </div>
            </td>
          </tr>
        `;
      }

    default:
      return '';
  }
}

function escapeHtml(text) {
  if (typeof text !== 'string') {
    text = String(text || '');
  }
  // Simple HTML escaping without using DOM
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

