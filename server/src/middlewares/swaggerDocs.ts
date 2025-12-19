import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import path from 'path';

export const swaggerDocs = () => {
  try {
    const swaggerDocument = YAML.load(path.join(__dirname, '../../swagger.yaml'));
    return [swaggerUi.serve, swaggerUi.setup(swaggerDocument)];
  } catch (err) {
    return (req: any, res: any, next: any) => next();
  }
};