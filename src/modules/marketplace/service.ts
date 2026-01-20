import { MedusaService } from "@medusajs/utils"

type InjectedDependencies = {
  // Add your dependencies here
}

class MarketplaceModuleService extends MedusaService({}) {
  protected readonly moduleDeclaration_: Record<string, unknown>

  constructor(container: InjectedDependencies, moduleDeclaration?: Record<string, unknown>) {
    super(container)
    this.moduleDeclaration_ = moduleDeclaration ?? {}
  }

  // Add your custom service methods here
}

export default MarketplaceModuleService
