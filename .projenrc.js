const { awscdk, DevEnvironmentDockerImage } = require('projen');
const { Stability } = require('projen/lib/cdk');
const { UpgradeDependenciesSchedule } = require('projen/lib/javascript');

const project = new awscdk.AwsCdkConstructLibrary({
  author: 'Stefan Freitag',
  authorAddress: 'stefan.freitag@udo.edu',
  authorOrganization: false,
  catalog: {
    twitter: 'stefanfreitag',
    announce: false,
  },
  cdkVersion: '2.280.1',
  jsiiVersion: '~7.1.0',
  description: 'Archive Azure DevOps git repositories to AWS S3',
  codeCov: true,
  defaultReleaseBranch: 'main',
  depsUpgradeOptions: {
    workflowOptions: {
      schedule: UpgradeDependenciesSchedule.MONTHLY,
    },
  },
  devContainer: true,
  githubOptions: {
    pullRequestLintOptions: {
      trigger: 'pull_request',
    },
  },
  devDeps: ['@aws-cdk/integ-tests-alpha@2.280.1-alpha.0', '@aws-cdk/integ-runner@2.210.3', 'ts-node'],
  keywords: ['aws', 'azure-devops', 'cdk', 'backup', 's3'],
  name: 'azure-devops-repository-archiver',
  majorVersion: 1,
  repositoryUrl: 'https://github.com/stefanfreitag/azure_s3_repository_archiver.git',
  stability: Stability.STABLE,
  npmjsProvenance: true,
  npmTrustedPublishing: true,
  publishToMaven: {
    javaPackage: 'io.github.stefanfreitag.cdk.azures3repositoryarchiver',
    mavenArtifactId: 'azureS3RepositoryArchiver',
    mavenGroupId: 'io.github.stefanfreitag',
  },
  publishToNuget: {
    dotNetNamespace: 'Io.Github.StefanFreitag',
    packageId: 'Io.Github.StefanFreitag.AzureS3RepositoryArchiver',
  },
  publishToPypi: {
    module: 'azure_devops_repository_archiver',
    distName: 'azure-devops-repository-archiver',
    trustedPublishing: true,
  },
});

project.devContainer.name='cdk-dev-environment';
project.devContainer.addDockerImage(DevEnvironmentDockerImage.fromFile('.gitpod.Dockerfile'));
project.devContainer.addVscodeExtensions('esbenp.prettier-vscode', 'dbaeumer.vscode-eslint');

const common_exclude = ['.history/', '.venv', '.idea'];
project.npmignore.exclude(...common_exclude);
project.gitignore.exclude(...common_exclude);

project.synth();