import { registerBlockType } from '@wordpress/blocks';
import {
    InspectorControls,
    useBlockProps
} from '@wordpress/block-editor';
import {
    PanelBody,
    SelectControl,
    TextControl,
    ToggleControl
} from '@wordpress/components';
import { ServerSideRender } from '@wordpress/editor';
import { __ } from '@wordpress/i18n';

import metadata from './block.json';
import './style.scss';

const presets = {
    entradas: {
        label: 'Entradas',
        searchUrl: '/blog',
        queryParam: 's',
        openInNewTab: true,
        placeholder: 'Buscar entradas...'
    },
    proyectos: {
        label: 'Proyectos',
        searchUrl: '/mis-proyectos-web',
        queryParam: 's-search',
        openInNewTab: true,
        placeholder: 'Buscar proyectos...'
    },
    ponencias: {
        label: 'Ponencias',
        searchUrl: '/ponencias',
        queryParam: 's-search',
        openInNewTab: true,
        placeholder: 'Buscar ponencias...'
    }
};

function Edit({ attributes, setAttributes }) {
    const {
        preset,
        searchUrl,
        queryParam,
        openInNewTab,
        label,
        placeholder
    } = attributes;

    const blockProps = useBlockProps();

    return (
        <>
            <InspectorControls>
                <PanelBody title={__('Configuración de Búsqueda', 'martatorre')}>
                    <SelectControl
                        label={__('Preset', 'martatorre')}
                        help={__('Selecciona una configuración predefinida o personaliza manualmente', 'martatorre')}
                        value={preset}
                        options={[
                            { label: 'Personalizado', value: '' },
                            { label: 'Entradas', value: 'entradas' },
                            { label: 'Proyectos', value: 'proyectos' },
                            { label: 'Ponencias', value: 'ponencias' }
                        ]}
                        onChange={(value) => {
                            if (value && presets[value]) {
                                setAttributes({
                                    preset: value,
                                    ...presets[value]
                                });
                            } else {
                                setAttributes({ preset: '' });
                            }
                        }}
                    />

                    <TextControl
                        label={__('URL de Búsqueda', 'martatorre')}
                        help={__('Página donde se mostrarán los resultados (ej: /blog, /projects, o https://external.com)', 'martatorre')}
                        value={searchUrl}
                        placeholder="https://example.com/search"
                        onChange={(value) =>
                            setAttributes({ searchUrl: value, preset: '' })
                        }
                    />

                    <TextControl
                        label={__('Nombre del Parámetro', 'martatorre')}
                        help={__('Nombre del parámetro en la URL (ej: "s", "q", "search")', 'martatorre')}
                        value={queryParam}
                        placeholder="s"
                        onChange={(value) =>
                            setAttributes({ queryParam: value, preset: '' })
                        }
                    />

                    <ToggleControl
                        label={__('Abrir en Nueva Pestaña', 'martatorre')}
                        help={__('Abrir resultados en una nueva pestaña del navegador', 'martatorre')}
                        checked={openInNewTab}
                        onChange={(value) =>
                            setAttributes({ openInNewTab: value, preset: '' })
                        }
                    />

                    <TextControl
                        label={__('Etiqueta del Campo', 'martatorre')}
                        value={label}
                        placeholder="Buscador"
                        onChange={(value) =>
                            setAttributes({ label: value, preset: '' })
                        }
                    />

                    <TextControl
                        label={__('Texto de Placeholder', 'martatorre')}
                        value={placeholder}
                        placeholder="Buscar..."
                        onChange={(value) =>
                            setAttributes({ placeholder: value, preset: '' })
                        }
                    />
                </PanelBody>
            </InspectorControls>

            <div {...blockProps}>
                <ServerSideRender
                    block={metadata.name}
                    attributes={attributes}
                />
            </div>
        </>
    );
}

registerBlockType(metadata.name, {
    edit: Edit,
    save: () => null
});
