make db
make[1]: Entering directory '/goinfre/zalaksya/ft_transcendence'
docker compose up -d db adminer
make[1]: Leaving directory '/goinfre/zalaksya/ft_transcendence'
backend/mvnw -f backend/ spring-boot:run
[INFO] Scanning for projects...
[INFO] 
[INFO] -------------------------< com.ordex:backend >--------------------------
[INFO] Building backend 0.0.1-SNAPSHOT
[INFO]   from pom.xml
[INFO] --------------------------------[ jar ]---------------------------------
[INFO] 
[INFO] >>> spring-boot:3.4.13:run (default-cli) > test-compile @ backend >>>
[INFO] 
[INFO] --- resources:3.3.1:resources (default-resources) @ backend ---
[INFO] Copying 1 resource from src/main/resources to target/classes
[INFO] Copying 0 resource from src/main/resources to target/classes
[INFO] 
[INFO] --- compiler:3.13.0:compile (default-compile) @ backend ---
[INFO] Recompiling the module because of changed source code.
[INFO] Compiling 93 source files with javac [debug parameters release 21] to target/classes
[INFO] -------------------------------------------------------------
[ERROR] COMPILATION ERROR : 
[INFO] -------------------------------------------------------------
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/common/repository/UserRepository.java:[6,25] java.lang.foreign.Linker is a preview API and is disabled by default.
  (use --enable-preview to enable preview APIs)
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/common/repository/UserRepository.java:[6,32] java.lang.foreign.Linker.Option is a preview API and is disabled by default.
  (use --enable-preview to enable preview APIs)
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/category/service/CategoryServiceImpl.java:[43,57] cannot find symbol
  symbol:   method builder()
  location: class com.ordex.backend.common.entity.IngredientCategory
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/category/service/CategoryServiceImpl.java:[44,31] cannot find symbol
  symbol:   method getTitle()
  location: variable request of type com.ordex.backend.category.api.dto.CreateCategoryRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/category/service/CategoryServiceImpl.java:[64,34] cannot find symbol
  symbol:   method getTitle()
  location: variable request of type com.ordex.backend.category.api.dto.UpdateCategoryRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/category/service/CategoryServiceImpl.java:[85,32] cannot find symbol
  symbol:   method builder()
  location: class com.ordex.backend.category.api.dto.CategoryResponse
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/category/service/CategoryServiceImpl.java:[86,29] cannot find symbol
  symbol:   method getId()
  location: variable category of type com.ordex.backend.common.entity.IngredientCategory
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/category/service/CategoryServiceImpl.java:[87,32] cannot find symbol
  symbol:   method getTitle()
  location: variable category of type com.ordex.backend.common.entity.IngredientCategory
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[76,34] cannot find symbol
  symbol:   method getCategoryId()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[79,42] cannot find symbol
  symbol:   method getCategoryId()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[83,34] cannot find symbol
  symbol:   method getSupplierId()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[86,42] cannot find symbol
  symbol:   method getSupplierId()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[89,43] cannot find symbol
  symbol:   method builder()
  location: class com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[90,30] cannot find symbol
  symbol:   method getName()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[93,43] cannot find symbol
  symbol:   method getQuantity()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[94,38] cannot find symbol
  symbol:   method getMinimumStock()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[95,31] cannot find symbol
  symbol:   method getPrice()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[96,30] cannot find symbol
  symbol:   method getUnit()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[97,40] cannot find symbol
  symbol:   method getExpirationDate()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[104,20] cannot find symbol
  symbol:   method getQuantity()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[105,27] cannot find symbol
  symbol:   method getQuantity()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[108,39] cannot find symbol
  symbol:   method builder()
  location: class com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[110,52] cannot find symbol
  symbol:   method getQuantity()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[111,43] cannot find symbol
  symbol:   method getPrice()
  location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[134,34] cannot find symbol
  symbol:   method getCategoryId()
  location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[137,42] cannot find symbol
  symbol:   method getCategoryId()
  location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[141,34] cannot find symbol
  symbol:   method getSupplierId()
  location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[144,42] cannot find symbol
  symbol:   method getSupplierId()
  location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[147,40] cannot find symbol
  symbol:   method getAvailableQuantity()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[149,35] cannot find symbol
  symbol:   method getName()
  location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[150,19] cannot find symbol
  symbol:   method setCategory(com.ordex.backend.common.entity.IngredientCategory)
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[151,19] cannot find symbol
  symbol:   method setSupplier(com.ordex.backend.common.entity.Supplier)
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[152,43] cannot find symbol
  symbol:   method getMinimumStock()
  location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[153,36] cannot find symbol
  symbol:   method getPrice()
  location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[154,35] cannot find symbol
  symbol:   method getUnit()
  location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[156,20] cannot find symbol
  symbol:   method getQuantity()
  location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[158,41] cannot find symbol
  symbol:   method getQuantity()
  location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[162,23] cannot find symbol
  symbol:   method setAvailableQuantity(java.lang.Double)
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[167,43] cannot find symbol
  symbol:   method builder()
  location: class com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[170,50] cannot find symbol
  symbol:   method getPrice()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[194,19] cannot find symbol
  symbol:   method setActive(boolean)
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[208,19] cannot find symbol
  symbol:   method setActive(boolean)
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[217,27] cannot find symbol
  symbol:   method getExpirationDate()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[220,27] cannot find symbol
  symbol:   method getAvailableQuantity()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[223,27] cannot find symbol
  symbol:   method getMinimumStock()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[250,34] cannot find symbol
  symbol:   method builder()
  location: class com.ordex.backend.ingredients.api.dto.IngredientResponse
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[251,31] cannot find symbol
  symbol:   method getId()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[252,33] cannot find symbol
  symbol:   method getName()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[254,35] cannot find symbol
  symbol:   method getCategory()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[257,35] cannot find symbol
  symbol:   method getSupplier()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[260,35] cannot find symbol
  symbol:   method getAvailableQuantity()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[263,35] cannot find symbol
  symbol:   method getPrice()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[266,35] cannot find symbol
  symbol:   method getMinimumStock()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[269,35] cannot find symbol
  symbol:   method getUnit()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[272,35] cannot find symbol
  symbol:   method getExpirationDate()
  location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/ProductService.java:[22,20] cannot find symbol
  symbol:   method getId()
  location: variable product of type com.ordex.backend.common.entity.Product
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/ProductService.java:[23,20] cannot find symbol
  symbol:   method getTitle()
  location: variable product of type com.ordex.backend.common.entity.Product
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/ProductService.java:[24,20] cannot find symbol
  symbol:   method getDescription()
  location: variable product of type com.ordex.backend.common.entity.Product
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/ProductService.java:[25,20] cannot find symbol
  symbol:   method getPrice()
  location: variable product of type com.ordex.backend.common.entity.Product
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/ProductService.java:[26,20] cannot find symbol
  symbol:   method getImage()
  location: variable product of type com.ordex.backend.common.entity.Product
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[49,21] cannot find symbol
  symbol:   method getOrder()
  location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[50,31] cannot find symbol
  symbol:   method getOrder()
  location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[53,42] cannot find symbol
  symbol:   method builder()
  location: class com.ordex.backend.stockmovement.api.dto.IngredientMovementResponse
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[54,29] cannot find symbol
  symbol:   method getId()
  location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[55,39] cannot find symbol
  symbol:   method getIngredient()
  location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[56,41] cannot find symbol
  symbol:   method getIngredient()
  location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[57,39] cannot find symbol
  symbol:   method getMovementType()
  location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[58,41] cannot find symbol
  symbol:   method getQuantityChange()
  location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[59,32] cannot find symbol
  symbol:   method getPrice()
  location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[60,33] cannot find symbol
  symbol:   method getReason()
  location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[62,36] cannot find symbol
  symbol:   method getCreatedAt()
  location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/supplier/service/SupplierServiceImpl.java:[46,37] cannot find symbol
  symbol:   method builder()
  location: class com.ordex.backend.common.entity.Supplier
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/supplier/service/SupplierServiceImpl.java:[47,22] cannot find symbol
  symbol:   method getName()
  location: variable request of type com.ordex.backend.supplier.api.dto.CreateSupplierRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/supplier/service/SupplierServiceImpl.java:[67,33] cannot find symbol
  symbol:   method getName()
  location: variable request of type com.ordex.backend.supplier.api.dto.UpdateSupplierRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/supplier/service/SupplierServiceImpl.java:[88,32] cannot find symbol
  symbol:   method builder()
  location: class com.ordex.backend.supplier.api.dto.SupplierResponse
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/supplier/service/SupplierServiceImpl.java:[89,29] cannot find symbol
  symbol:   method getId()
  location: variable supplier of type com.ordex.backend.common.entity.Supplier
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/supplier/service/SupplierServiceImpl.java:[90,31] cannot find symbol
  symbol:   method getName()
  location: variable supplier of type com.ordex.backend.common.entity.Supplier
[INFO] 77 errors 
[INFO] -------------------------------------------------------------
[INFO] ------------------------------------------------------------------------
[INFO] BUILD FAILURE
[INFO] ------------------------------------------------------------------------
[INFO] Total time:  2.366 s
[INFO] Finished at: 2026-10-09T14:33:59+01:00
[INFO] ------------------------------------------------------------------------
[ERROR] Failed to execute goal org.apache.maven.plugins:maven-compiler-plugin:3.13.0:compile (default-compile) on project backend: Compilation failure: Compilation failure: 
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/common/repository/UserRepository.java:[6,25] java.lang.foreign.Linker is a preview API and is disabled by default.
[ERROR]   (use --enable-preview to enable preview APIs)
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/common/repository/UserRepository.java:[6,32] java.lang.foreign.Linker.Option is a preview API and is disabled by default.
[ERROR]   (use --enable-preview to enable preview APIs)
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/category/service/CategoryServiceImpl.java:[43,57] cannot find symbol
[ERROR]   symbol:   method builder()
[ERROR]   location: class com.ordex.backend.common.entity.IngredientCategory
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/category/service/CategoryServiceImpl.java:[44,31] cannot find symbol
[ERROR]   symbol:   method getTitle()
[ERROR]   location: variable request of type com.ordex.backend.category.api.dto.CreateCategoryRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/category/service/CategoryServiceImpl.java:[64,34] cannot find symbol
[ERROR]   symbol:   method getTitle()
[ERROR]   location: variable request of type com.ordex.backend.category.api.dto.UpdateCategoryRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/category/service/CategoryServiceImpl.java:[85,32] cannot find symbol
[ERROR]   symbol:   method builder()
[ERROR]   location: class com.ordex.backend.category.api.dto.CategoryResponse
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/category/service/CategoryServiceImpl.java:[86,29] cannot find symbol
[ERROR]   symbol:   method getId()
[ERROR]   location: variable category of type com.ordex.backend.common.entity.IngredientCategory
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/category/service/CategoryServiceImpl.java:[87,32] cannot find symbol
[ERROR]   symbol:   method getTitle()
[ERROR]   location: variable category of type com.ordex.backend.common.entity.IngredientCategory
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[76,34] cannot find symbol
[ERROR]   symbol:   method getCategoryId()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[79,42] cannot find symbol
[ERROR]   symbol:   method getCategoryId()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[83,34] cannot find symbol
[ERROR]   symbol:   method getSupplierId()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[86,42] cannot find symbol
[ERROR]   symbol:   method getSupplierId()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[89,43] cannot find symbol
[ERROR]   symbol:   method builder()
[ERROR]   location: class com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[90,30] cannot find symbol
[ERROR]   symbol:   method getName()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[93,43] cannot find symbol
[ERROR]   symbol:   method getQuantity()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[94,38] cannot find symbol
[ERROR]   symbol:   method getMinimumStock()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[95,31] cannot find symbol
[ERROR]   symbol:   method getPrice()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[96,30] cannot find symbol
[ERROR]   symbol:   method getUnit()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[97,40] cannot find symbol
[ERROR]   symbol:   method getExpirationDate()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[104,20] cannot find symbol
[ERROR]   symbol:   method getQuantity()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[105,27] cannot find symbol
[ERROR]   symbol:   method getQuantity()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[108,39] cannot find symbol
[ERROR]   symbol:   method builder()
[ERROR]   location: class com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[110,52] cannot find symbol
[ERROR]   symbol:   method getQuantity()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[111,43] cannot find symbol
[ERROR]   symbol:   method getPrice()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.CreateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[134,34] cannot find symbol
[ERROR]   symbol:   method getCategoryId()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[137,42] cannot find symbol
[ERROR]   symbol:   method getCategoryId()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[141,34] cannot find symbol
[ERROR]   symbol:   method getSupplierId()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[144,42] cannot find symbol
[ERROR]   symbol:   method getSupplierId()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[147,40] cannot find symbol
[ERROR]   symbol:   method getAvailableQuantity()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[149,35] cannot find symbol
[ERROR]   symbol:   method getName()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[150,19] cannot find symbol
[ERROR]   symbol:   method setCategory(com.ordex.backend.common.entity.IngredientCategory)
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[151,19] cannot find symbol
[ERROR]   symbol:   method setSupplier(com.ordex.backend.common.entity.Supplier)
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[152,43] cannot find symbol
[ERROR]   symbol:   method getMinimumStock()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[153,36] cannot find symbol
[ERROR]   symbol:   method getPrice()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[154,35] cannot find symbol
[ERROR]   symbol:   method getUnit()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[156,20] cannot find symbol
[ERROR]   symbol:   method getQuantity()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[158,41] cannot find symbol
[ERROR]   symbol:   method getQuantity()
[ERROR]   location: variable request of type com.ordex.backend.ingredients.api.dto.UpdateIngredientRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[162,23] cannot find symbol
[ERROR]   symbol:   method setAvailableQuantity(java.lang.Double)
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[167,43] cannot find symbol
[ERROR]   symbol:   method builder()
[ERROR]   location: class com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[170,50] cannot find symbol
[ERROR]   symbol:   method getPrice()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[194,19] cannot find symbol
[ERROR]   symbol:   method setActive(boolean)
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[208,19] cannot find symbol
[ERROR]   symbol:   method setActive(boolean)
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[217,27] cannot find symbol
[ERROR]   symbol:   method getExpirationDate()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[220,27] cannot find symbol
[ERROR]   symbol:   method getAvailableQuantity()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[223,27] cannot find symbol
[ERROR]   symbol:   method getMinimumStock()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[250,34] cannot find symbol
[ERROR]   symbol:   method builder()
[ERROR]   location: class com.ordex.backend.ingredients.api.dto.IngredientResponse
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[251,31] cannot find symbol
[ERROR]   symbol:   method getId()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[252,33] cannot find symbol
[ERROR]   symbol:   method getName()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[254,35] cannot find symbol
[ERROR]   symbol:   method getCategory()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[257,35] cannot find symbol
[ERROR]   symbol:   method getSupplier()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[260,35] cannot find symbol
[ERROR]   symbol:   method getAvailableQuantity()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[263,35] cannot find symbol
[ERROR]   symbol:   method getPrice()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[266,35] cannot find symbol
[ERROR]   symbol:   method getMinimumStock()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[269,35] cannot find symbol
[ERROR]   symbol:   method getUnit()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/ingredients/service/ingredientsServiceImpl.java:[272,35] cannot find symbol
[ERROR]   symbol:   method getExpirationDate()
[ERROR]   location: variable ingredient of type com.ordex.backend.common.entity.Ingredient
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/ProductService.java:[22,20] cannot find symbol
[ERROR]   symbol:   method getId()
[ERROR]   location: variable product of type com.ordex.backend.common.entity.Product
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/ProductService.java:[23,20] cannot find symbol
[ERROR]   symbol:   method getTitle()
[ERROR]   location: variable product of type com.ordex.backend.common.entity.Product
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/ProductService.java:[24,20] cannot find symbol
[ERROR]   symbol:   method getDescription()
[ERROR]   location: variable product of type com.ordex.backend.common.entity.Product
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/ProductService.java:[25,20] cannot find symbol
[ERROR]   symbol:   method getPrice()
[ERROR]   location: variable product of type com.ordex.backend.common.entity.Product
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/menu/service/ProductService.java:[26,20] cannot find symbol
[ERROR]   symbol:   method getImage()
[ERROR]   location: variable product of type com.ordex.backend.common.entity.Product
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[49,21] cannot find symbol
[ERROR]   symbol:   method getOrder()
[ERROR]   location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[50,31] cannot find symbol
[ERROR]   symbol:   method getOrder()
[ERROR]   location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[53,42] cannot find symbol
[ERROR]   symbol:   method builder()
[ERROR]   location: class com.ordex.backend.stockmovement.api.dto.IngredientMovementResponse
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[54,29] cannot find symbol
[ERROR]   symbol:   method getId()
[ERROR]   location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[55,39] cannot find symbol
[ERROR]   symbol:   method getIngredient()
[ERROR]   location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[56,41] cannot find symbol
[ERROR]   symbol:   method getIngredient()
[ERROR]   location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[57,39] cannot find symbol
[ERROR]   symbol:   method getMovementType()
[ERROR]   location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[58,41] cannot find symbol
[ERROR]   symbol:   method getQuantityChange()
[ERROR]   location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[59,32] cannot find symbol
[ERROR]   symbol:   method getPrice()
[ERROR]   location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[60,33] cannot find symbol
[ERROR]   symbol:   method getReason()
[ERROR]   location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/stockmovement/service/IngredientMovementServiceImpl.java:[62,36] cannot find symbol
[ERROR]   symbol:   method getCreatedAt()
[ERROR]   location: variable movement of type com.ordex.backend.common.entity.IngredientMovement
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/supplier/service/SupplierServiceImpl.java:[46,37] cannot find symbol
[ERROR]   symbol:   method builder()
[ERROR]   location: class com.ordex.backend.common.entity.Supplier
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/supplier/service/SupplierServiceImpl.java:[47,22] cannot find symbol
[ERROR]   symbol:   method getName()
[ERROR]   location: variable request of type com.ordex.backend.supplier.api.dto.CreateSupplierRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/supplier/service/SupplierServiceImpl.java:[67,33] cannot find symbol
[ERROR]   symbol:   method getName()
[ERROR]   location: variable request of type com.ordex.backend.supplier.api.dto.UpdateSupplierRequest
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/supplier/service/SupplierServiceImpl.java:[88,32] cannot find symbol
[ERROR]   symbol:   method builder()
[ERROR]   location: class com.ordex.backend.supplier.api.dto.SupplierResponse
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/supplier/service/SupplierServiceImpl.java:[89,29] cannot find symbol
[ERROR]   symbol:   method getId()
[ERROR]   location: variable supplier of type com.ordex.backend.common.entity.Supplier
[ERROR] /goinfre/zalaksya/ft_transcendence/backend/src/main/java/com/ordex/backend/supplier/service/SupplierServiceImpl.java:[90,31] cannot find symbol
[ERROR]   symbol:   method getName()
[ERROR]   location: variable supplier of type com.ordex.backend.common.entity.Supplier
[ERROR] -> [Help 1]
[ERROR] 
[ERROR] To see the full stack trace of the errors, re-run Maven with the -e switch.
[ERROR] Re-run Maven using the -X switch to enable full debug logging.
[ERROR] 
[ERROR] For more information about the errors and possible solutions, please read the following articles:
[ERROR] [Help 1] http://cwiki.apache.org/confluence/display/MAVEN/MojoFailureException
