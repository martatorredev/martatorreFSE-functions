import {
    registerFormatType,
    toggleFormat
} from '@wordpress/rich-text';

import { RichTextToolbarButton } from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';

import './index.scss';

const formatName = 'mtdev/sr-only';

registerFormatType(formatName, {
    title: __('Solo lector de pantalla', 'martatorre'),
    tagName: 'span',
    className: 'is-visually-hidden',

    edit({ isActive, value, onChange, onFocus }) {
        return (
            <RichTextToolbarButton
                icon="hidden"
                title={__('Solo lector de pantalla', 'martatorre')}
                isActive={isActive}
                onClick={() => {
                    onChange(toggleFormat(value, {
                        type: formatName
                    }));

                    onFocus();
                }}
            />
        );
    }
});
